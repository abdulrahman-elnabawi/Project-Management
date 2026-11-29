import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
    const token = localStorage.getItem("token")
    //if not token, redirect to login page
if (!token) {
    return <Navigate to="/Login" replace />;
  }
  return children;

}