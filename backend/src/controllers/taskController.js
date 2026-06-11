import Task from "../models/Task.js";
import { logActivity } from "../utils/logActivity.js";

// @desc    Create a new task for the logged-in user
// @route   POST /api/tasks
// @access  Private
export const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    if (!title) {
      res.status(400);
      throw new Error("Title is required");
    }

    const task = await Task.create({
      title,
      description,
      status,
      owner: req.user._id,
    });

    await logActivity(req.user._id, "task_created", `Created task "${task.title}"`);

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all tasks belonging to the logged-in user
// @route   GET /api/tasks
// @access  Private
export const getMyTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single task owned by the logged-in user
// @route   GET /api/tasks/:id
// @access  Private
export const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a task owned by the logged-in user
// @route   PUT /api/tasks/:id
// @access  Private
export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    const { title, description, status } = req.body;
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;

    const updatedTask = await task.save();

    await logActivity(req.user._id, "task_updated", `Updated task "${updatedTask.title}"`);

    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task owned by the logged-in user
// @route   DELETE /api/tasks/:id
// @access  Private
export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    await task.deleteOne();

    await logActivity(req.user._id, "task_deleted", `Deleted task "${task.title}"`);

    res.json({ message: "Task deleted successfully", _id: req.params.id });
  } catch (error) {
    next(error);
  }
};
