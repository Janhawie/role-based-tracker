import User from "../models/User.js";
import Task from "../models/Task.js";
import ActivityLog from "../models/ActivityLog.js";
import { logActivity } from "../utils/logActivity.js";

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a user (and their tasks)
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    if (user._id.equals(req.user._id)) {
      res.status(400);
      throw new Error("You cannot delete your own account");
    }

    await Task.deleteMany({ owner: user._id });
    await user.deleteOne();

    res.json({ message: "User deleted successfully", _id: req.params.id });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a user's status (active/inactive)
// @route   PATCH /api/admin/users/:id/status
// @access  Private/Admin
export const updateUserStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!["active", "inactive"].includes(status)) {
      res.status(400);
      throw new Error("Status must be either 'active' or 'inactive'");
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    if (user._id.equals(req.user._id)) {
      res.status(400);
      throw new Error("You cannot change the status of your own account");
    }

    user.status = status;
    await user.save();

    res.json(user.toSafeObject());
  } catch (error) {
    next(error);
  }
};

// @desc    Get all tasks created by all users
// @route   GET /api/admin/tasks
// @access  Private/Admin
export const getAllTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find()
      .populate("owner", "name email")
      .sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete any task
// @route   DELETE /api/admin/tasks/:id
// @access  Private/Admin
export const deleteAnyTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    await task.deleteOne();

    await logActivity(req.user._id, "task_deleted", `Admin deleted task "${task.title}"`);

    res.json({ message: "Task deleted successfully", _id: req.params.id });
  } catch (error) {
    next(error);
  }
};

// @desc    Get recent activity logs across all users
// @route   GET /api/admin/activity-logs
// @access  Private/Admin
export const getActivityLogs = async (req, res, next) => {
  try {
    const logs = await ActivityLog.find()
      .populate("user", "name email role")
      .sort({ createdAt: -1 })
      .limit(200);
    res.json(logs);
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard analytics summary
// @route   GET /api/admin/analytics
// @access  Private/Admin
export const getAnalytics = async (req, res, next) => {
  try {
    const [totalUsers, totalTasks, completedTasks, pendingTasks] = await Promise.all([
      User.countDocuments(),
      Task.countDocuments(),
      Task.countDocuments({ status: "completed" }),
      Task.countDocuments({ status: "pending" }),
    ]);

    res.json({ totalUsers, totalTasks, completedTasks, pendingTasks });
  } catch (error) {
    next(error);
  }
};
