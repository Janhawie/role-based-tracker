import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/roleMiddleware.js";
import {
  getAllUsers,
  deleteUser,
  updateUserStatus,
  getAllTasks,
  deleteAnyTask,
  getActivityLogs,
  getAnalytics,
} from "../controllers/adminController.js";

const router = express.Router();

router.use(protect, adminOnly);

router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);
router.patch("/users/:id/status", updateUserStatus);

router.get("/tasks", getAllTasks);
router.delete("/tasks/:id", deleteAnyTask);

router.get("/activity-logs", getActivityLogs);

router.get("/analytics", getAnalytics);

export default router;
