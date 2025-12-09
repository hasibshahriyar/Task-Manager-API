import { prisma } from '../lib/prisma';
import { Task, TaskStatus, TaskPriority, Prisma } from '@prisma/client';

/**
 * Task Filter Interface
 */
interface TaskFilter {
    status?: TaskStatus;
    priority?: TaskPriority;
    search?: string;
}

/**
 * Task Repository
 * Handles data persistence for tasks using Prisma ORM
 * Following Repository Pattern and Single Responsibility Principle
 */
class TaskRepository {
    /**
     * Create a new task
     * @param data - Task creation data
     * @param userId - User ID
     * @returns Created task
     */
    async create(
        data: {
            title: string;
            description: string;
            priority?: TaskPriority;
            dueDate?: Date;
        },
        userId: string
    ): Promise<Task> {
        return prisma.task.create({
            data: {
                title: data.title,
                description: data.description,
                priority: data.priority || TaskPriority.MEDIUM,
                dueDate: data.dueDate,
                userId
            }
        });
    }

    /**
     * Find all tasks for a user with optional filtering
     * Time Complexity: O(log n) with indexes
     */
    async findByUserId(userId: string, filters?: TaskFilter): Promise<Task[]> {
        const where: Prisma.TaskWhereInput = { userId };

        if (filters?.status) {
            where.status = filters.status;
        }

        if (filters?.priority) {
            where.priority = filters.priority;
        }

        if (filters?.search) {
            where.OR = [
                { title: { contains: filters.search, mode: 'insensitive' } },
                { description: { contains: filters.search, mode: 'insensitive' } }
            ];
        }

        return prisma.task.findMany({
            where,
            orderBy: { createdAt: 'desc' }
        });
    }

    /**
     * Find task by ID
     */
    async findById(taskId: string): Promise<Task | null> {
        return prisma.task.findUnique({
            where: { id: taskId }
        });
    }

    /**
     * Update a task
     */
    async update(taskId: string, data: Prisma.TaskUpdateInput): Promise<Task> {
        return prisma.task.update({
            where: { id: taskId },
            data
        });
    }

    /**
     * Delete a task
     */
    async delete(taskId: string): Promise<Task> {
        return prisma.task.delete({
            where: { id: taskId }
        });
    }

    /**
     * Get task statistics for a user
     */
    async getStats(userId: string): Promise<{
        total: number;
        todo: number;
        inProgress: number;
        completed: number;
        cancelled: number;
    }> {
        const [total, todo, inProgress, completed, cancelled] = await Promise.all([
            prisma.task.count({ where: { userId } }),
            prisma.task.count({ where: { userId, status: TaskStatus.TODO } }),
            prisma.task.count({ where: { userId, status: TaskStatus.IN_PROGRESS } }),
            prisma.task.count({ where: { userId, status: TaskStatus.COMPLETED } }),
            prisma.task.count({ where: { userId, status: TaskStatus.CANCELLED } })
        ]);

        return { total, todo, inProgress, completed, cancelled };
    }
}

// Export singleton instance
export const taskRepository = new TaskRepository();
