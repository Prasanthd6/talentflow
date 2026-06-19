import '../types/express';
import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import { verifyAccessToken } from '../utils/tokenUtils';
import { userRepository } from '../repositories/user.repository';

export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      throw new ApiError(401, 'UNAUTHORIZED', 'Authentication required');
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyAccessToken(token);

    const user = await userRepository.findById(payload.userId);
    if (!user || !user.isActive) {
      throw new ApiError(401, 'UNAUTHORIZED', 'User not found or inactive');
    }

    req.user = {
      id: String(user._id),
      organizationId: String(user.organizationId),
      email: user.email,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
    };

    next();
  } catch (error) {
    if (error instanceof ApiError) {
      next(error);
      return;
    }
    next(new ApiError(401, 'UNAUTHORIZED', 'Invalid or expired token'));
  }
};
