import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";

const ProtectedRoute = ({
  children,
  adminOnly = false,
}: {
  children: React.ReactNode;

  adminOnly?: boolean;
}) => {
  const authenticated = isAuthenticated();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user.role !== "ADMIN") {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default ProtectedRoute;
