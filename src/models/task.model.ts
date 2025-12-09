import { TaskStatus, TaskPriority } from '@prisma/client';

/**
 * Re-export Prisma enums for use in other modules
 */
export { TaskStatus, TaskPriority };

/**
 * Create Task DTO
 */
export interface ICreateTaskDTO {
    title: string;
    description: string;
    priority?: TaskPriority;
    dueDate?: Date;
}

/**
 * Update Task DTO
 */
export interface IUpdateTaskDTO {
    title?: string;
    description?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: Date;
}

/**
 * Task Filter Options
 */
export interface ITaskFilter {
    status?: TaskStatus;
    priority?: TaskPriority;
    search?: string;
}
