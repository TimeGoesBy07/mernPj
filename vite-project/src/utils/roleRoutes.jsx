import React from "react";
import { useAuth } from "../context/authContext";
import LinearProgress from "@mui/material/LinearProgress";
import { Navigate } from "react-router-dom";

const RoleRoutes = ({ children, requiredRole }) => {
	const { user, loading } = useAuth();

	if (loading) {
		return <LinearProgress variant="determinate"></LinearProgress>;
	}

  if(!requiredRole.includes(user.role)){
    <Navigate to="/unauthorized" />
  }

	return user ? children : <Navigate to="/login" replace />;
};

export default RoleRoutes;
