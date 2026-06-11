import axiosClient from "./axiosClient";

export const fetchTasks = () => axiosClient.get("/tasks").then((res) => res.data);

export const createTask = (payload) =>
  axiosClient.post("/tasks", payload).then((res) => res.data);

export const updateTask = (id, payload) =>
  axiosClient.put(`/tasks/${id}`, payload).then((res) => res.data);

export const deleteTask = (id) =>
  axiosClient.delete(`/tasks/${id}`).then((res) => res.data);
