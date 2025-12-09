import { User } from '@prisma/client';

/**
 * User creation DTO (Data Transfer Object)
 * Used for creating new users
 */
export interface ICreateUserDTO {
    email: string;
    password: string;
    name: string;
}

/**
 * User response DTO
 * Excludes sensitive data like password
 */
export interface IUserResponse {
    id: string;
    email: string;
    name: string;
    createdAt: Date;
}

/**
 * Login credentials DTO
 */
export interface ILoginDTO {
    email: string;
    password: string;
}

/**
 * Auth response with token
 */
export interface IAuthResponse {
    user: IUserResponse;
    token: string;
}

/**
 * Re-export User type from Prisma
 */
export type { User };
