import { taskRepository } from '../repositories/task.repository';
import { Task, TaskStatus, TaskPriority } from '@prisma/client';
import { ICreateTaskDTO, IUpdateTaskDTO, ITaskFilter } from '../models/task.model';
import { AppError } from '../utils/AppError';

/**
 * Task Service
 * Business logic for task management
 * Following Single Responsibility Principle (SRP)
 */
class TaskService {
    /**
     * Create a new task
     * @param taskData - Task creation data
     * @param userId - ID of the user creating the task
     * @returns Created task
     */
    async createTask(taskData: ICreateTaskDTO, userId: string): Promise<Task> {
        // Validate task data
        if (!taskData.title || taskData.title.trim().length === 0) {
            throw new AppError('Task title is required', 400);
        }

        if (taskData.title.length > 100) {
            throw new AppError('Task title must be less than 100 characters', 400);
        }

        if (taskData.description && taskData.description.length > 500) {
            throw new AppError('Task description must be less than 500 characters', 400);
        }

        return await taskRepository.create(taskData, userId);
    }

    /**
     * Get all tasks for a user
     * @param userId - User ID
     * @param filters - Optional filters
     * @returns Array of tasks
     */
    async getUserTasks(userId: string, filters?: ITaskFilter): Promise<Task[]> {
        return await taskRepository.findByUserId(userId, filters);
    }

    /**
     * Get a single task by ID
     * @param taskId - Task ID
     * @param userId - User ID (for ownership verification)
     * @returns Task or throws error
     */
    async getTaskById(taskId: string, userId: string): Promise<Task> {
        const task = await taskRepository.findById(taskId);

        if (!task) {
            throw new AppError('Task not found', 404);
        }

        // Verify ownership
        if (task.userId !== userId) {
            throw new AppError('Access denied. This task belongs to another user', 403);
        }

        return task;
    }

    /**
     * Update a task
     * @param taskId - Task ID
     * @param updates - Update data
     * @param userId - User ID (for ownership verification)
     * @returns Updated task
     */
    async updateTask(taskId: string, updates: IUpdateTaskDTO, userId: string): Promise<Task> {
        // Verify ownership first
        await this.getTaskById(taskId, userId);

        // Validate updates
        if (updates.title !== undefined && updates.title.trim().length === 0) {
            throw new AppError('Task title cannot be empty', 400);
        }

        return await taskRepository.update(taskId, updates);
    }

    /**
     * Delete a task
     * @param taskId - Task ID
     * @param userId - User ID (for ownership verification)
     * @returns Success boolean
     */
    async deleteTask(taskId: string, userId: string): Promise<boolean> {
        // Verify ownership first
        await this.getTaskById(taskId, userId);

        await taskRepository.delete(taskId);
        return true;
    }

    /**
     * Get task statistics for a user
     * @param userId - User ID
     * @returns Statistics object
     */
    async getTaskStats(userId: string): Promise<Record<string, number>> {
        return await taskRepository.getStats(userId);
    }
}

// Export singleton instance
export const taskService = new TaskService();
