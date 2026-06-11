import { useEffect, useState } from "react";
import { fetchAnalytics } from "../../api/admin";
import Loader from "../../components/common/Loader";
import StatCard from "../../components/admin/StatCard";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const data = await fetchAnalytics();
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Admin Overview</h1>
      </div>

      {error && <div className="form-error">{error}</div>}

      {loading ? (
        <Loader />
      ) : (
        stats && (
          <div className="stats-grid">
            <StatCard label="Total Users" value={stats.totalUsers} tone="info" />
            <StatCard label="Total Tasks" value={stats.totalTasks} tone="info" />
            <StatCard label="Completed Tasks" value={stats.completedTasks} tone="success" />
            <StatCard label="Pending Tasks" value={stats.pendingTasks} tone="warning" />
          </div>
        )
      )}
    </div>
  );
};

export default AdminDashboard;
