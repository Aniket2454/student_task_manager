const express = require('express');
const { body, validationResult } = require('express-validator');
const Task = require('../models/Task');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All task routes are protected — require valid JWT
router.use(authMiddleware);

// ── GET /api/tasks ────────────────────────────────────────────────────────────
// Get all tasks for the logged-in user, sorted by dueDate ascending
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.userId }).sort({ dueDate: 1, createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error('Get tasks error:', err.message);
    res.status(500).json({ error: 'Server error fetching tasks.' });
  }
});

// ── POST /api/tasks ───────────────────────────────────────────────────────────
// Create a new task
router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Task title is required').isLength({ max: 100 }).withMessage('Title must be under 100 characters'),
    body('description').optional().isLength({ max: 500 }).withMessage('Description must be under 500 characters'),
    body('dueDate').optional({ nullable: true }).isISO8601().withMessage('Invalid date format'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { title, description, dueDate } = req.body;

    try {
      const task = new Task({
        userId: req.user.userId,
        title,
        description: description || '',
        dueDate: dueDate ? new Date(dueDate) : null,
        status: 'Pending',
      });

      await task.save();
      res.status(201).json(task);
    } catch (err) {
      console.error('Create task error:', err.message);
      res.status(500).json({ error: 'Server error creating task.' });
    }
  }
);

// ── PUT /api/tasks/:id ────────────────────────────────────────────────────────
// Update task status (Pending <-> Completed)
router.put('/:id', async (req, res) => {
  const { status } = req.body;

  if (!['Pending', 'Completed'].includes(status)) {
    return res.status(400).json({ error: 'Status must be Pending or Completed.' });
  }

  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    // Ensure the task belongs to the logged-in user
    if (task.userId.toString() !== req.user.userId) {
      return res.status(403).json({ error: 'Not authorized to update this task.' });
    }

    task.status = status;
    await task.save();

    res.json(task);
  } catch (err) {
    console.error('Update task error:', err.message);
    res.status(500).json({ error: 'Server error updating task.' });
  }
});

// ── DELETE /api/tasks/:id ─────────────────────────────────────────────────────
// Delete a task — only the owner can delete
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    // Ensure the task belongs to the logged-in user
    if (task.userId.toString() !== req.user.userId) {
      return res.status(403).json({ error: 'Not authorized to delete this task.' });
    }

    await task.deleteOne();
    res.json({ message: 'Task deleted successfully.' });
  } catch (err) {
    console.error('Delete task error:', err.message);
    res.status(500).json({ error: 'Server error deleting task.' });
  }
});

module.exports = router;
