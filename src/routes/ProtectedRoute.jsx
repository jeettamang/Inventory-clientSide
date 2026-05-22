import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user } = useContext(AuthContext);

  const storedUser = JSON.parse(localStorage.getItem("user"));
  const activeUser = storedUser || user;

  if (!activeUser) {
    return <Navigate to="/login" />;
  }

  const hashAccess = requiredRole
    ? requiredRole.includes(activeUser.role)
    : true;
  if (!hashAccess) {
    console.log("Access Denied. Found role:", activeUser.role);
    return <Navigate to="/unauthorized" />;
  }
  return children;
};

export default ProtectedRoute;
