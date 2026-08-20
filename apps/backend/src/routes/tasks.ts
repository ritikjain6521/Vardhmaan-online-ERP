import express, { Response } from 'express';
import { protect, AuthRequest } from '../middleware/authMiddleware';
import Task from '../models/Task';

const router = express.Router();

router.use(protect);

// Get all tasks (with filters for Kanban board)
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const query: any = {};
    if (req.query.status) query.status = req.query.status;
    if (req.query.priority) query.priority = req.query.priority;
    if (req.query.assignee) query.assignees = req.query.assignee;

    const tasks = await Task.find(query)
      .populate('assignees', 'name email')
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

// Create Task
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const task = new Task({
      ...req.body,
      createdBy: req.user._id
    });
    const created = await task.save();
    res.status(201).json(created);
  } catch (error: any) {
    res.status(400).json({ message: 'Failed to create task', error: error.message });
  }
});

// Update Task Status (for drag and drop)
router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (error: any) {
    res.status(400).json({ message: 'Failed to update task', error: error.message });
  }
});

export default router;
