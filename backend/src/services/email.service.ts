import { env } from '../config/env';
import { logger } from '../utils/logger';

// Mock email service — logs reset link to console in development
export class EmailService {
  async sendPasswordResetEmail(email: string, resetToken: string): Promise<void> {
    const resetUrl = `${env.FRONTEND_URL}/reset-password/${resetToken}`;
    logger.info(`[MOCK EMAIL] Password reset link for ${email}: ${resetUrl}`);
  }
}

export const emailService = new EmailService();
