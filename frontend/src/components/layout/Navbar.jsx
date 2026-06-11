import { useAuth } from "../../context/useAuth";
import Badge from "../common/Badge";
import "./Layout.css";

const Navbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <button
        className="sidebar-toggle"
        onClick={onToggleSidebar}
        aria-label="Toggle navigation menu"
        type="button"
      >
        <span />
        <span />
        <span />
      </button>

      <h1 className="navbar-title">Avidus Task Manager</h1>

      <div className="navbar-user">
        <span className="navbar-username">{user?.name}</span>
        <Badge tone={user?.role === "admin" ? "info" : "neutral"}>{user?.role}</Badge>
        <button className="btn btn-secondary" onClick={logout} type="button">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
