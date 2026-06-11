import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import "./Layout.css";

const linkClass = ({ isActive }) => `sidebar-link${isActive ? " active" : ""}`;

const Sidebar = ({ open, onNavigate }) => {
  const { isAdmin } = useAuth();

  return (
    <aside className={`sidebar${open ? " open" : ""}`}>
      <nav>
        <NavLink to="/dashboard" className={linkClass} onClick={onNavigate}>
          My Tasks
        </NavLink>

        {isAdmin && (
          <>
            <p className="sidebar-section">Admin</p>
            <NavLink to="/admin" end className={linkClass} onClick={onNavigate}>
              Overview
            </NavLink>
            <NavLink to="/admin/users" className={linkClass} onClick={onNavigate}>
              User Management
            </NavLink>
            <NavLink to="/admin/tasks" className={linkClass} onClick={onNavigate}>
              Task Monitoring
            </NavLink>
            <NavLink to="/admin/activity-logs" className={linkClass} onClick={onNavigate}>
              Activity Logs
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
