import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoutes({ role }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  if (!token) return <Navigate to="/" />;

  if (role && role !== userRole) return <Navigate to="/" />;

  return <Outlet />;
}

export default ProtectedRoutes;