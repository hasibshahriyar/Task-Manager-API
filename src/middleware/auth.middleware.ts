import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/auth.service';
import { AppError } from '../utils/AppError';

/**
 * Extended Request interface with user property
 */
export interface AuthenticatedRequest extends Request {
    user?: {
        userId: string;
    };
}

/**
 * Authentication Middleware
 * Verifies JWT token and attaches user to request
 * Following Middleware Pattern
 */
export const authMiddleware = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new AppError('Access denied. No token provided', 401);
        }

        // Extract token
        const token = authHeader.split(' ')[1];

        if (!token) {
            throw new AppError('Access denied. Invalid token format', 401);
        }

        // Verify token
        const decoded = authService.verifyToken(token);

        // Attach user to request
        req.user = { userId: decoded.userId };

        next();
    } catch (error) {
        next(error);
    }
};
