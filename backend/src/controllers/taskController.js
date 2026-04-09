const Task = require('../models/Task');
const mongoose = require('mongoose');

// @desc    Get all tasks
// @route   GET /api/tasks
const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    const formattedTasks = tasks.map((task) => ({
      id: task._id,
      title: task.title,
      completed: task.completed,
      createdAt: task.createdAt,
    }));
    res.status(200).json({
      success: true,
      message: "Tasks retrieved successfully",
      data: formattedTasks,
    });
  } catch (error) {
    res.status(500);
    next(error);
  }
};

// @desc    Create a task
// @route   POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const { title } = req.body;
    if (!title || title.trim() === '') {
      res.status(400);
      throw new Error('Title is required and cannot be empty');
    }
    const task = await Task.create({ title: title.trim() });
    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: {
        id: task._id,
        title: task.title,
        completed: task.completed,
        createdAt: task.createdAt,
      },
    });
  } catch (error) {
    if (!res.statusCode || res.statusCode === 200) res.status(500);
    next(error);
  }
};

// @desc    Update a task status
// @route   PATCH /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { completed, title } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400);
      throw new Error('Invalid task ID');
    }

    if (completed !== undefined && typeof completed !== 'boolean') {
      res.status(400);
      throw new Error('Completed status must be a boolean');
    }

    const task = await Task.findById(id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    if (completed !== undefined) {
      task.completed = completed;
    }
    
    if (title !== undefined) {
      if (title.trim() === '') {
        res.status(400);
        throw new Error('Title cannot be empty');
      }
      task.title = title.trim();
    }
    
    await task.save();

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: {
        id: task._id,
        title: task.title,
        completed: task.completed,
        createdAt: task.createdAt,
      },
    });
  } catch (error) {
    if (!res.statusCode || res.statusCode === 200) res.status(500);
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400);
      throw new Error('Invalid task ID');
    }

    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    res.status(200).json({ 
      success: true,
      message: 'Task deleted successfully',
      data: { id }
    });
  } catch (error) {
    if (!res.statusCode || res.statusCode === 200) res.status(500);
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
