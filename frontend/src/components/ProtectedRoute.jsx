import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/authContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <main className="page-placeholder" />;
  // Not logged in: go to the login page and come back here afterwards
  return user ? children : <Navigate to="/account" replace state={{ from: location.pathname }} />;
};

export default ProtectedRoute;
