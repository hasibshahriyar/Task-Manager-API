import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/auth.service';

/**
 * Auth Controller
 * Handles HTTP requests for authentication
 * Following Controller Pattern - thin controllers, fat services
 */
class AuthController {
    /**
     * Register a new user
     * POST /api/auth/register
     */
    async register(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { email, password, name } = req.body;

            const result = await authService.register({ email, password, name });

            res.status(201).json({
                success: true,
                message: 'User registered successfully',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Login user
     * POST /api/auth/login
     */
    async login(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { email, password } = req.body;

            const result = await authService.login({ email, password });

            res.status(200).json({
                success: true,
                message: 'Login successful',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get current user profile
     * GET /api/auth/me
     */
    async getProfile(req: any, res: Response, next: NextFunction): Promise<void> {
        try {
            const userId = req.user?.userId;

            res.status(200).json({
                success: true,
                data: {
                    userId,
                    message: 'Authenticated user'
                }
            });
        } catch (error) {
            next(error);
        }
    }
}

// Export singleton instance
export const authController = new AuthController();
