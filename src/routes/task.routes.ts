import { Router } from 'express';
import { taskController } from '../controllers/task.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

/**
 * Task Routes
 * All routes are protected - require authentication
 * 
 * GET /api/tasks - Get all tasks for user
 * GET /api/tasks/stats - Get task statistics
 * GET /api/tasks/:id - Get single task
 * POST /api/tasks - Create new task
 * PUT /api/tasks/:id - Update task
 * DELETE /api/tasks/:id - Delete task
 */

// Apply auth middleware to all routes
router.use(authMiddleware);

// Task routes
router.get('/stats', (req, res, next) => taskController.getStats(req, res, next));
router.get('/', (req, res, next) => taskController.getTasks(req, res, next));
router.get('/:id', (req, res, next) => taskController.getTaskById(req, res, next));
router.post('/', (req, res, next) => taskController.createTask(req, res, next));
router.put('/:id', (req, res, next) => taskController.updateTask(req, res, next));
router.delete('/:id', (req, res, next) => taskController.deleteTask(req, res, next));

export default router;
