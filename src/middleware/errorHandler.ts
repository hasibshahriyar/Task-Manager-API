import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';

/**
 * Global Error Handler Middleware
 * Centralizes error handling following DRY principle
 */
export const errorHandler = (
    error: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    console.error(`[ERROR] ${new Date().toISOString()}:`, error.message);

    // Handle custom AppError
    if (error instanceof AppError) {
        res.status(error.statusCode).json({
            success: false,
            error: {
                message: error.message,
                statusCode: error.statusCode
            }
        });
        return;
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
        res.status(400).json({
            success: false,
            error: {
                message: 'Validation failed',
                details: error.message
            }
        });
        return;
    }

    // Handle JWT errors
    if (error.name === 'JsonWebTokenError') {
        res.status(401).json({
            success: false,
            error: {
                message: 'Invalid token'
            }
        });
        return;
    }

    if (error.name === 'TokenExpiredError') {
        res.status(401).json({
            success: false,
            error: {
                message: 'Token expired'
            }
        });
        return;
    }

    // Handle unknown errors
    res.status(500).json({
        success: false,
        error: {
            message: 'Internal server error',
            ...(process.env.NODE_ENV === 'development' && { details: error.message })
        }
    });
};
