import { Request } from 'express';
import { ApiError } from '../utils/ApiError';
import { formatUserResponse } from '../utils/formatters';
import {
  comparePassword,
  compareToken,
  generateResetToken,
  hashPassword,
  hashResetToken,
  hashToken,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from '../utils/tokenUtils';
import { organizationRepository } from '../repositories/organization.repository';
import { userRepository } from '../repositories/user.repository';
import { activityLogService } from './activityLog.service';
import { emailService } from './email.service';
import { TokenPayload } from '../types/auth.types';
import { getDatabaseStatus } from '../config/database';

const RESET_TOKEN_EXPIRY_MS = 60 * 60 * 1000; // 1 hour

export class AuthService {
  private ensureDatabaseConnected(): void {
    if (getDatabaseStatus() !== 'connected') {
      throw new ApiError(
        503,
        'DATABASE_UNAVAILABLE',
        'Database is not connected. Set MONGODB_URI in backend/.env and restart the server.'
      );
    }
  }

  private buildTokenPayload(user: {
    _id: unknown;
    organizationId: unknown;
    email: string;
    role: string;
  }): TokenPayload {
    return {
      userId: String(user._id),
      organizationId: String(user.organizationId),
      email: user.email,
      role: user.role as TokenPayload['role'],
    };
  }

  private async issueTokens(user: {
    _id: unknown;
    organizationId: unknown;
    email: string;
    role: string;
  }) {
    const payload = this.buildTokenPayload(user);
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);
    const refreshTokenHash = await hashToken(refreshToken);

    await userRepository.updateRefreshToken(String(user._id), refreshTokenHash);

    return { accessToken, refreshToken };
  }

  async register(
    data: {
      organizationName: string;
      firstName: string;
      lastName: string;
      email: string;
      password: string;
    },
    req?: Request
  ) {
    this.ensureDatabaseConnected();

    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new ApiError(409, 'EMAIL_EXISTS', 'An account with this email already exists');
    }

    const organization = await organizationRepository.create(data.organizationName);

    try {
      const passwordHash = await hashPassword(data.password);

      const user = await userRepository.create({
        organizationId: String(organization._id),
        email: data.email,
        passwordHash,
        firstName: data.firstName,
        lastName: data.lastName,
        role: 'admin',
      });

      const tokens = await this.issueTokens(user);

      await activityLogService.log({
        organizationId: String(organization._id),
        userId: String(user._id),
        action: 'user.registered',
        entityType: 'user',
        entityId: String(user._id),
        metadata: { email: user.email },
        req,
      });

      return {
        user: formatUserResponse(user),
        organization: {
          id: String(organization._id),
          name: organization.name,
          slug: organization.slug,
        },
        tokens,
      };
    } catch (error) {
      const { Organization } = await import('../models/Organization.model');
      await Organization.findByIdAndDelete(organization._id);
      throw error;
    }
  }

  async login(data: { email: string; password: string }, req?: Request) {
    this.ensureDatabaseConnected();

    const user = await userRepository.findByEmail(data.email);
    if (!user || !user.isActive) {
      throw new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
    }

    const isValid = await comparePassword(data.password, user.passwordHash);
    if (!isValid) {
      throw new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
    }

    const tokens = await this.issueTokens(user);
    await userRepository.updateLastLogin(String(user._id));

    await activityLogService.log({
      organizationId: String(user.organizationId),
      userId: String(user._id),
      action: 'user.login',
      entityType: 'user',
      entityId: String(user._id),
      req,
    });

    const organization = await organizationRepository.findById(String(user.organizationId));

    return {
      user: formatUserResponse(user),
      organization: organization
        ? { id: String(organization._id), name: organization.name, slug: organization.slug }
        : null,
      tokens,
    };
  }

  async refresh(refreshToken: string) {
    this.ensureDatabaseConnected();

    let payload: TokenPayload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      throw new ApiError(401, 'INVALID_REFRESH_TOKEN', 'Invalid or expired refresh token');
    }

    const user = await userRepository.findByIdWithSecrets(payload.userId);
    if (!user || !user.isActive || !user.refreshTokenHash) {
      throw new ApiError(401, 'INVALID_REFRESH_TOKEN', 'Invalid or expired refresh token');
    }

    const isValid = await compareToken(refreshToken, user.refreshTokenHash);
    if (!isValid) {
      throw new ApiError(401, 'INVALID_REFRESH_TOKEN', 'Invalid or expired refresh token');
    }

    const tokens = await this.issueTokens(user);

    return {
      user: formatUserResponse(user),
      tokens,
    };
  }

  async logout(userId: string, req?: Request) {
    this.ensureDatabaseConnected();

    const user = await userRepository.findById(userId);
    if (user) {
      await userRepository.updateRefreshToken(userId, null);

      await activityLogService.log({
        organizationId: String(user.organizationId),
        userId,
        action: 'user.logout',
        entityType: 'user',
        entityId: userId,
        req,
      });
    }
  }

  async getMe(userId: string) {
    this.ensureDatabaseConnected();

    const user = await userRepository.findById(userId);
    if (!user || !user.isActive) {
      throw new ApiError(404, 'USER_NOT_FOUND', 'User not found');
    }

    const organization = await organizationRepository.findById(String(user.organizationId));

    return {
      user: formatUserResponse(user),
      organization: organization
        ? { id: String(organization._id), name: organization.name, slug: organization.slug }
        : null,
    };
  }

  async forgotPassword(email: string) {
    this.ensureDatabaseConnected();

    const user = await userRepository.findByEmail(email);
    if (!user) {
      // Don't reveal whether email exists
      return { message: 'If that email exists, a reset link has been sent' };
    }

    const resetToken = generateResetToken();
    const tokenHash = hashResetToken(resetToken);
    const expires = new Date(Date.now() + RESET_TOKEN_EXPIRY_MS);

    await userRepository.setPasswordResetToken(String(user._id), tokenHash, expires);
    await emailService.sendPasswordResetEmail(user.email, resetToken);

    return { message: 'If that email exists, a reset link has been sent' };
  }

  async resetPassword(token: string, password: string) {
    this.ensureDatabaseConnected();

    const tokenHash = hashResetToken(token);
    const { User } = await import('../models/User.model');

    const matchedUser = await User.findOne({
      passwordResetToken: tokenHash,
      passwordResetExpires: { $gt: new Date() },
    }).select('+passwordResetToken +passwordResetExpires');

    if (!matchedUser) {
      throw new ApiError(400, 'INVALID_RESET_TOKEN', 'Invalid or expired reset token');
    }

    const passwordHash = await hashPassword(password);
    await userRepository.updatePassword(String(matchedUser._id), passwordHash);
    await userRepository.clearPasswordResetToken(String(matchedUser._id));
    await userRepository.updateRefreshToken(String(matchedUser._id), null);

    return { message: 'Password reset successfully' };
  }
}

export const authService = new AuthService();
