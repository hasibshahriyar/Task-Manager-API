import { Response, NextFunction } from 'express';
import { taskService } from '../services/task.service';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { TaskStatus, TaskPriority } from '@prisma/client';

/**
 * Task Controller
 * Handles HTTP requests for task management
 * Following Controller Pattern - thin controllers, fat services
 */
class TaskController {
    /**
     * Create a new task
     * POST /api/tasks
     */
    async createTask(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
        try {
            const userId = req.user!.userId;
            const { title, description, priority, dueDate } = req.body;

            const task = await taskService.createTask(
                { title, description: description || '', priority, dueDate: dueDate ? new Date(dueDate) : undefined },
                userId
            );

            res.status(201).json({
                success: true,
                message: 'Task created successfully',
                data: task
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get all tasks for the authenticated user
     * GET /api/tasks
     */
    async getTasks(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
        try {
            const userId = req.user!.userId;

            // Parse query filters
            const filters = {
                status: req.query.status as TaskStatus | undefined,
                priority: req.query.priority as TaskPriority | undefined,
                search: req.query.search as string | undefined
            };

            const tasks = await taskService.getUserTasks(userId, filters);

            res.status(200).json({
                success: true,
                count: tasks.length,
                data: tasks
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get a single task by ID
     * GET /api/tasks/:id
     */
    async getTaskById(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
        try {
            const userId = req.user!.userId;
            const taskId = req.params.id;

            const task = await taskService.getTaskById(taskId, userId);

            res.status(200).json({
                success: true,
                data: task
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Update a task
     * PUT /api/tasks/:id
     */
    async updateTask(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
        try {
            const userId = req.user!.userId;
            const taskId = req.params.id;
            const updates = req.body;

            const task = await taskService.updateTask(taskId, updates, userId);

            res.status(200).json({
                success: true,
                message: 'Task updated successfully',
                data: task
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Delete a task
     * DELETE /api/tasks/:id
     */
    async deleteTask(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
        try {
            const userId = req.user!.userId;
            const taskId = req.params.id;

            await taskService.deleteTask(taskId, userId);

            res.status(200).json({
                success: true,
                message: 'Task deleted successfully'
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get task statistics
     * GET /api/tasks/stats
     */
    async getStats(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
        try {
            const userId = req.user!.userId;

            const stats = await taskService.getTaskStats(userId);

            res.status(200).json({
                success: true,
                data: stats
            });
        } catch (error) {
            next(error);
        }
    }
}

// Export singleton instance
export const taskController = new TaskController();
