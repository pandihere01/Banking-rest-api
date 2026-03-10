import { Navigate } from "react-router-dom";
import { getToken, getRole } from "../Services/authServices";

const ProtectedRoute = ({ children, allowedRole }) => {
  const token = getToken();
  const role = getRole();

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (!role) return <Navigate to="/login" />;

   // ADMIN can access USER routes also
  if (allowedRole === "USER" && role === "ADMIN") {
    return children;
  }

  if (allowedRole && role !== allowedRole) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default ProtectedRoute;
