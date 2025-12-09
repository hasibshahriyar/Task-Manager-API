import { prisma } from '../lib/prisma';
import { User, Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';

/**
 * User Repository
 * Handles data persistence for users using Prisma ORM
 * Following Repository Pattern for data abstraction
 */
class UserRepository {
    /**
     * Find user by email
     * Time Complexity: O(1) with index
     */
    async findByEmail(email: string): Promise<User | null> {
        return prisma.user.findUnique({
            where: { email }
        });
    }

    /**
     * Find user by ID
     * Time Complexity: O(1) with primary key
     */
    async findById(id: string): Promise<User | null> {
        return prisma.user.findUnique({
            where: { id }
        });
    }

    /**
     * Create a new user
     * @param data - User creation data
     * @returns Created user
     */
    async create(data: { email: string; password: string; name: string }): Promise<User> {
        const hashedPassword = await bcrypt.hash(data.password, 10);

        return prisma.user.create({
            data: {
                email: data.email,
                password: hashedPassword,
                name: data.name
            }
        });
    }

    /**
     * Update a user
     * @param id - User ID
     * @param data - Update data
     * @returns Updated user
     */
    async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
        return prisma.user.update({
            where: { id },
            data
        });
    }

    /**
     * Delete a user
     * @param id - User ID
     * @returns Deleted user
     */
    async delete(id: string): Promise<User> {
        return prisma.user.delete({
            where: { id }
        });
    }

    /**
     * Get all users (for admin purposes)
     */
    async findAll(): Promise<User[]> {
        return prisma.user.findMany({
            orderBy: { createdAt: 'desc' }
        });
    }
}

// Export singleton instance
export const userRepository = new UserRepository();
