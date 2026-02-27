import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import LinearProgress from "@mui/material/LinearProgress";
import AdminNavBar from "../components/dashboard/navBar.jsx";

const DashboardPage = () => {
	const { user, loading } = useAuth();
	const navigate = useNavigate();

	if (loading) {
		return (
			<LinearProgress variant="determinate" value={progress}></LinearProgress>
		);
	}

	if (!user) {
		navigate("/login");
	}

	return (
		<div style={{ display: "flex" }}>
			<AdminNavBar />
		</div>
	);
};

export default DashboardPage;
