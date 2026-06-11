import axiosClient from "./axiosClient";

export const fetchAnalytics = () => axiosClient.get("/admin/analytics").then((res) => res.data);

export const fetchUsers = () => axiosClient.get("/admin/users").then((res) => res.data);

export const deleteUserApi = (id) =>
  axiosClient.delete(`/admin/users/${id}`).then((res) => res.data);

export const updateUserStatusApi = (id, status) =>
  axiosClient.patch(`/admin/users/${id}/status`, { status }).then((res) => res.data);

export const fetchAllTasks = () => axiosClient.get("/admin/tasks").then((res) => res.data);

export const deleteAnyTaskApi = (id) =>
  axiosClient.delete(`/admin/tasks/${id}`).then((res) => res.data);

export const fetchActivityLogs = () =>
  axiosClient.get("/admin/activity-logs").then((res) => res.data);
