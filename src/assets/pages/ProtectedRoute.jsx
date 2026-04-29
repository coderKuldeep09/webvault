import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, roleRequired }) {
  const role = localStorage.getItem("role"); // User role from localStorage

  if (!role) {
    return <Navigate to="/login" />;
  }

  if (roleRequired && role !== roleRequired) {
    return <Navigate to="/" />;
  }

  return children;
}