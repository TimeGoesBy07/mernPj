import { useAuth } from "../../context/authContext.jsx";
import { useNavigate } from "react-router-dom";
import LinearProgress from "@mui/material/LinearProgress";

const AdminSettings = () => {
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
		<div>
			Admin Setting
		</div>
	);
};

export default AdminSettings;
