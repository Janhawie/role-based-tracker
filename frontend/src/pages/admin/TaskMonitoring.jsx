import { useEffect, useState } from "react";
import { fetchAllTasks, deleteAnyTaskApi } from "../../api/admin";
import Loader from "../../components/common/Loader";
import Badge from "../../components/common/Badge";

const TaskMonitoring = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await fetchAllTasks();
        setTasks(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load tasks");
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete task "${task.title}"?`)) return;

    try {
      await deleteAnyTaskApi(task._id);
      setTasks((prev) => prev.filter((t) => t._id !== task._id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete task");
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Task Monitoring</h1>
      </div>

      {error && <div className="form-error">{error}</div>}

      {loading ? (
        <Loader />
      ) : tasks.length === 0 ? (
        <div className="empty-state">No tasks found.</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Owner</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task._id}>
                  <td>{task.title}</td>
                  <td>
                    {task.owner?.name || "Unknown"}
                    <br />
                    <span className="table-subtext">{task.owner?.email}</span>
                  </td>
                  <td>
                    <Badge tone={task.status === "completed" ? "success" : "warning"}>
                      {task.status}
                    </Badge>
                  </td>
                  <td>{new Date(task.createdAt).toLocaleString()}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(task)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TaskMonitoring;
