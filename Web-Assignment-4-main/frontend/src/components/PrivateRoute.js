// frontend/src/components/PrivateRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, adminOnly = false }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role"); // save role on login

  if (!token) return <Navigate to="/login" />;

  if (adminOnly && userRole !== "admin") return <Navigate to="/" />;

  return children;
};

export default PrivateRoute;
