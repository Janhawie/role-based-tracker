import { useEffect, useState } from "react";
import { fetchActivityLogs } from "../../api/admin";
import Loader from "../../components/common/Loader";
import Badge from "../../components/common/Badge";

const ACTION_LABELS = {
  login: "Login",
  task_created: "Task Created",
  task_updated: "Task Updated",
  task_deleted: "Task Deleted",
};

const ACTION_TONES = {
  login: "info",
  task_created: "success",
  task_updated: "warning",
  task_deleted: "danger",
};

const ActivityLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadLogs = async () => {
      try {
        const data = await fetchActivityLogs();
        setLogs(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load activity logs");
      } finally {
        setLoading(false);
      }
    };

    loadLogs();
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Activity Logs</h1>
      </div>

      {error && <div className="form-error">{error}</div>}

      {loading ? (
        <Loader />
      ) : logs.length === 0 ? (
        <div className="empty-state">No activity recorded yet.</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Action</th>
                <th>Details</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log._id}>
                  <td>
                    {log.user?.name || "Unknown"}
                    <br />
                    <span className="table-subtext">{log.user?.email}</span>
                  </td>
                  <td>
                    <Badge tone={ACTION_TONES[log.action] || "neutral"}>
                      {ACTION_LABELS[log.action] || log.action}
                    </Badge>
                  </td>
                  <td>{log.details}</td>
                  <td>{new Date(log.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ActivityLogs;
