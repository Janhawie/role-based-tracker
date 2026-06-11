import ActivityLog from "../models/ActivityLog.js";

// Records a user activity entry. Failures are logged but never interrupt the
// calling request, since activity tracking is supplementary to the main flow.
export const logActivity = async (userId, action, details = "") => {
  try {
    await ActivityLog.create({ user: userId, action, details });
  } catch (error) {
    console.error("Failed to record activity log:", error.message);
  }
};
