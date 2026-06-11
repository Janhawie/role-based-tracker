import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";

// Must be nested inside ProtectedRoute, which already guarantees an
// authenticated user before this route is reached.
const AdminRoute = () => {
  const { isAdmin } = useAuth();

  if (!isAdmin) return <Navigate to="/dashboard" replace />;

  return <Outlet />;
};

export default AdminRoute;
