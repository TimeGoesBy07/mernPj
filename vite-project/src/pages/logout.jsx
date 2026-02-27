/**
 * The log out feature
 * @param {}
 * @returns {}
 * @description Implement log out feature here
 * @modifiedDate 2026/1/21
 */
import { useAuth } from "../context/authContext";
import LogoutIcon from "@mui/icons-material/Logout";

const LogOut = () => {
	const { logout } = useAuth();

	return (
		<div>
			<LogoutIcon onClick={logout} />
		</div>
	);
};

export default LogOut;
