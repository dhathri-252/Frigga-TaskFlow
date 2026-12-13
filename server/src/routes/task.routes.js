import express from 'express';
import Task from '../models/Task.model.js';
import mongoose from 'mongoose';
import { validateTaskCreate, validateTaskUpdate } from '../middleware/validate.js';

const router = express.Router();

// GET all tasks
router.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tasks',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

// GET single task by ID
router.get('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }
    res.json({
      success: true,
      data: task,
    });
  } catch (error) {
    if (error instanceof mongoose.Error.CastError) {
      return res.status(400).json({
        success: false,
        message: 'Invalid ID format',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Failed to fetch task',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
}
);

// POST new task
router.post('/api/tasks', validateTaskCreate, async (req, res) => {
  try {
    const task = new Task(req.body);
    const savedTask = await task.save();
    res.status(201).json({
      success: true,
      data: savedTask,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to create task',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

// PUT update task by ID
router.put('/api/tasks/:id', validateTaskUpdate, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }
    // Apply updates
    Object.keys(req.body).forEach(key => (task[key] = req.body[key]));
    const updatedTask = await task.save();
    res.json({
      success: true,
      data: updatedTask,
    });
  } catch (error) {
    if (error instanceof mongoose.Error.CastError) {
      return res.status(400).json({
        success: false,
        message: 'Invalid ID format',
      });
    }
    if (error instanceof mongoose.Error.ValidationError) {
      const messages = Object.values(error.errors).map(el => el.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
        errors: messages,
      });
    }
    res.status(500).json({
      success: false,
      message: 'Failed to update task',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

// DELETE task
router.delete('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }
    res.json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    if (error instanceof mongoose.Error.CastError) {
      return res.status(400).json({
        success: false,
        message: 'Invalid ID format',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Failed to delete task',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

export default router;