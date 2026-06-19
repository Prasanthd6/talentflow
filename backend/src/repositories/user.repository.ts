import { User, IUser } from '../models/User.model';
import { UserRole } from '../types/enums';

export class UserRepository {
  async create(data: {
    organizationId: string;
    email: string;
    passwordHash: string;
    firstName: string;
    lastName: string;
    role: UserRole;
  }): Promise<IUser> {
    return User.create(data);
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return User.findOne({ email: email.toLowerCase() }).select('+passwordHash +refreshTokenHash +passwordResetToken +passwordResetExpires');
  }

  async findById(id: string): Promise<IUser | null> {
    return User.findById(id);
  }

  async findByIdWithSecrets(id: string): Promise<IUser | null> {
    return User.findById(id).select('+refreshTokenHash +passwordResetToken +passwordResetExpires');
  }

  async updateRefreshToken(userId: string, refreshTokenHash: string | null): Promise<void> {
    await User.findByIdAndUpdate(userId, { refreshTokenHash });
  }

  async updateLastLogin(userId: string): Promise<void> {
    await User.findByIdAndUpdate(userId, { lastLoginAt: new Date() });
  }

  async setPasswordResetToken(userId: string, tokenHash: string, expires: Date): Promise<void> {
    await User.findByIdAndUpdate(userId, {
      passwordResetToken: tokenHash,
      passwordResetExpires: expires,
    });
  }

  async clearPasswordResetToken(userId: string): Promise<void> {
    await User.findByIdAndUpdate(userId, {
      passwordResetToken: null,
      passwordResetExpires: null,
    });
  }

  async updatePassword(userId: string, passwordHash: string): Promise<void> {
    await User.findByIdAndUpdate(userId, { passwordHash });
  }
}

export const userRepository = new UserRepository();
