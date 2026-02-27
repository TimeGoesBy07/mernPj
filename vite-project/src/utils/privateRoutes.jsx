import { useAuth } from "../context/authContext";
import LinearProgress from "@mui/material/LinearProgress";
import { Navigate } from "react-router-dom";

const PrivateRoutes = ({ children }) => {
	const { user, loading } = useAuth();

	if (loading) {
		return <LinearProgress variant="determinate"></LinearProgress>;
	}

	return user ? children : <Navigate to="/login" replace />;
};

export default PrivateRoutes;
