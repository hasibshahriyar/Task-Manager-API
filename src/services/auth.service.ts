import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { userRepository } from '../repositories/user.repository';
import { ICreateUserDTO, ILoginDTO, IAuthResponse, IUserResponse } from '../models/user.model';
import { AppError } from '../utils/AppError';

/**
 * Authentication Service
 * Handles user registration, login, and token management
 * Following Single Responsibility Principle (SRP)
 */
class AuthService {
    private readonly jwtSecret: string;

    constructor() {
        this.jwtSecret = process.env.JWT_SECRET || 'default-secret-key';
    }

    /**
     * Register a new user
     * @param userData - User registration data
     * @returns Auth response with user and token
     */
    async register(userData: ICreateUserDTO): Promise<IAuthResponse> {
        // Check if user already exists
        const existingUser = await userRepository.findByEmail(userData.email);
        if (existingUser) {
            throw new AppError('User with this email already exists', 400);
        }

        // Validate email format
        if (!this.isValidEmail(userData.email)) {
            throw new AppError('Invalid email format', 400);
        }

        // Validate password strength
        if (!this.isValidPassword(userData.password)) {
            throw new AppError('Password must be at least 6 characters long', 400);
        }

        // Create user (password is hashed in repository)
        const newUser = await userRepository.create(userData);

        // Generate token
        const token = this.generateToken(newUser.id);

        // Return response without password
        const userResponse: IUserResponse = {
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
            createdAt: newUser.createdAt
        };

        return { user: userResponse, token };
    }

    /**
     * Login user
     * @param credentials - Login credentials
     * @returns Auth response with user and token
     */
    async login(credentials: ILoginDTO): Promise<IAuthResponse> {
        // Find user by email
        const user = await userRepository.findByEmail(credentials.email);
        if (!user) {
            throw new AppError('Invalid email or password', 401);
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
        if (!isPasswordValid) {
            throw new AppError('Invalid email or password', 401);
        }

        // Generate token
        const token = this.generateToken(user.id);

        // Return response without password
        const userResponse: IUserResponse = {
            id: user.id,
            email: user.email,
            name: user.name,
            createdAt: user.createdAt
        };

        return { user: userResponse, token };
    }

    /**
     * Verify JWT token
     * @param token - JWT token
     * @returns Decoded token payload
     */
    verifyToken(token: string): { userId: string } {
        try {
            const decoded = jwt.verify(token, this.jwtSecret) as { userId: string };
            return decoded;
        } catch (error) {
            throw new AppError('Invalid or expired token', 401);
        }
    }

    /**
     * Generate JWT token
     * @param userId - User ID to include in token
     * @returns JWT token string
     */
    private generateToken(userId: string): string {
        const options: SignOptions = { expiresIn: '24h' };
        return jwt.sign({ userId }, this.jwtSecret, options);
    }

    /**
     * Validate email format
     */
    private isValidEmail(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Validate password strength
     */
    private isValidPassword(password: string): boolean {
        return password.length >= 6;
    }
}

// Export singleton instance
export const authService = new AuthService();
