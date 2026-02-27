import { useState } from "react";
import { useAuth } from "../../context/authContext";
import { Outlet, useNavigate } from "react-router-dom";
import LinearProgress from "@mui/material/LinearProgress";
import { NavLink } from "react-router-dom";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import Toolbar from "@mui/material/Toolbar";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import Box from "@mui/material/Box";
import SettingsIcon from '@mui/icons-material/Settings';

const drawerWidth = 240;

const DrawerHeader = styled("div")(({ theme }) => ({
	display: "flex",
	alignItems: "center",
	padding: theme.spacing(0, 1),
	// necessary for content to be below app bar
	...theme.mixins.toolbar,
	justifyContent: "flex-end",
}));

const DashboardContent = ({ open, setOpen }) => {
	const { user, loading } = useAuth();
	const navigate = useNavigate();
	const [selectedIndex, setSelectedIndex] = useState(0);

	const handleListItemClick = (event, index) => {
		setSelectedIndex(index);
	};

	const handleDrawerClose = () => {
		setOpen(false);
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
		<div>
			<Drawer
				sx={{
					flexShrink: 0,
					"& .MuiDrawer-paper": {
						width: drawerWidth,
						boxSizing: "border-box",
					},
				}}
				variant="persistent"
				anchor="left"
				open={open}
			>
				<DrawerHeader>
					<ArrowForwardIosIcon onClick={handleDrawerClose} />
				</DrawerHeader>
				<Divider />

				<NavLink to="/admin-dashboard" style={{ textDecoration: "none" }}>
					<ListItem disablePadding>
						<ListItemButton
							selected={selectedIndex === 0}
							onClick={(event) => handleListItemClick(event, 0)}
						>
							<ListItemIcon>
								<AdminPanelSettingsIcon />
								<Typography
									variant="h6"
									noWrap
									component="div"
									sx={{ marginLeft: 1 }}
								>
									Admin
								</Typography>
							</ListItemIcon>
							<ListItemText />
						</ListItemButton>
					</ListItem>
				</NavLink>

				<NavLink
					to="/admin-dashboard/settings"
					style={{ textDecoration: "none" }}
				>
					<ListItem disablePadding>
						<ListItemButton
							selected={selectedIndex === 1}
							onClick={(event) => handleListItemClick(event, 1)}
						>
							<ListItemIcon>
								<SettingsIcon />
								<Typography
									variant="h6"
									noWrap
									component="div"
									sx={{ marginLeft: 1 }}
								>
									Setting
								</Typography>
							</ListItemIcon>
							<ListItemText />
						</ListItemButton>
					</ListItem>
				</NavLink>
			</Drawer>

			<Box
				component="main"
				sx={{
					ml: open ? `${drawerWidth}px` : 0,
					p: 3,
					transition: (theme) =>
						theme.transitions.create("margin", {
							easing: theme.transitions.easing.sharp,
							duration: theme.transitions.duration.enteringScreen,
						}),
				}}
			>
				<Toolbar />
				<Outlet />
			</Box>
		</div>
	);
};

export default DashboardContent;
