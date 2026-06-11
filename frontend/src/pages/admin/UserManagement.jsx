import { useEffect, useState } from "react";
import { fetchUsers, deleteUserApi, updateUserStatusApi } from "../../api/admin";
import Loader from "../../components/common/Loader";
import Badge from "../../components/common/Badge";
import { useAuth } from "../../context/useAuth";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user: currentUser } = useAuth();

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load users");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const handleToggleStatus = async (targetUser) => {
    const newStatus = targetUser.status === "active" ? "inactive" : "active";

    try {
      const updated = await updateUserStatusApi(targetUser._id, newStatus);
      setUsers((prev) => prev.map((u) => (u._id === updated._id ? updated : u)));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update user status");
    }
  };

  const handleDelete = async (targetUser) => {
    if (!window.confirm(`Delete user "${targetUser.name}"? This will also delete their tasks.`)) {
      return;
    }

    try {
      await deleteUserApi(targetUser._id);
      setUsers((prev) => prev.filter((u) => u._id !== targetUser._id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete user");
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>User Management</h1>
      </div>

      {error && <div className="form-error">{error}</div>}

      {loading ? (
        <Loader />
      ) : users.length === 0 ? (
        <div className="empty-state">No users found.</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <Badge tone={u.role === "admin" ? "info" : "neutral"}>{u.role}</Badge>
                  </td>
                  <td>
                    <Badge tone={u.status === "active" ? "success" : "danger"}>{u.status}</Badge>
                  </td>
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleToggleStatus(u)}
                        disabled={u._id === currentUser._id}
                      >
                        {u.status === "active" ? "Deactivate" : "Activate"}
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(u)}
                        disabled={u._id === currentUser._id}
                      >
                        Delete
                      </button>
                    </div>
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

export default UserManagement;
