// Component/ProtectedRoutes.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoutes = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Only check for role === 'admin'
  if (!user || user.role !== "admin") {
    return <Navigate to="/register" replace />;
  }

  return children;
};

export default ProtectedRoutes;


