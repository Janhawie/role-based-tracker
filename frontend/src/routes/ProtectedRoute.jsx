import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import Loader from "../components/common/Loader";

const ProtectedRoute = () => {
  const { user, token, loading } = useAuth();

  if (loading) return <Loader />;

  if (!token || !user) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export default ProtectedRoute;
