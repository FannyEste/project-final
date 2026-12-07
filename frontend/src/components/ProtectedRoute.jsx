import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/authContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/account" replace />;
};

export default ProtectedRoute;
