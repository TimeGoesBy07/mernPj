import React, { useState } from "react";
import { useAuth } from "../../context/authContext";
import { useNavigate } from "react-router-dom";
import LinearProgress from "@mui/material/LinearProgress";
import Typography from "@mui/material/Typography";
import MuiAppBar from "@mui/material/AppBar";
import { styled } from "@mui/material/styles";
import Toolbar from "@mui/material/Toolbar";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardContent from "./dashboardContent";
import LogOut from "../../pages/logout";
import Stack from "@mui/material/Stack";

const drawerWidth = 240;

const AppBar = styled(MuiAppBar, {
	shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
	transition: theme.transitions.create(["margin", "width"], {
		easing: theme.transitions.easing.sharp,
		duration: theme.transitions.duration.leavingScreen,
	}),
	variants: [
		{
			props: ({ open }) => open,
			style: {
				width: `calc(100% - ${drawerWidth}px)`,
				marginLeft: `${drawerWidth}px`,
				transition: theme.transitions.create(["margin", "width"], {
					easing: theme.transitions.easing.easeOut,
					duration: theme.transitions.duration.enteringScreen,
				}),
			},
		},
	],
}));

const AdminNavBar = () => {
	const { user, loading } = useAuth();
	const navigate = useNavigate();
	const [open, setOpen] = useState(false);

	const handleDrawerOpen = () => {
		setOpen(true);
	};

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
			<AppBar position="fixed" open={open}>
				<Toolbar>
					<Stack
						direction="row"
						alignItems="center"
						justifyContent="space-between"
						sx={{ width: "100%" }}
					>
						<Stack spacing={2} direction="row" sx={{ alignItems: "center" }}>
							<MenuIcon
								onClick={handleDrawerOpen}
								sx={{ display: open ? "none" : "block" }}
							/>
							<Typography variant="h5" noWrap component="div">
								Dashboard, Welcome {user && user.name}
							</Typography>
						</Stack>
						<LogOut />
					</Stack>
				</Toolbar>
			</AppBar>

			<DashboardContent open={open} setOpen={setOpen} />
		</div>
	);
};

export default AdminNavBar;
