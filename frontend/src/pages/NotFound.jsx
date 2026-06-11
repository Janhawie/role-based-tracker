import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="app-placeholder">
    <h1>404</h1>
    <p>The page you're looking for doesn't exist.</p>
    <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: "1rem" }}>
      Back to dashboard
    </Link>
  </div>
);

export default NotFound;
