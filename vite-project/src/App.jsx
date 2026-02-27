import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import LogIn from "./pages/login.jsx";
import DashboardPage from "./pages/dashboard.jsx";
import EmployeeDashboard from "./pages/employee.jsx";
import PrivateRoutes from "./utils/privateRoutes.jsx";
import RoleRoutes from "./utils/roleRoutes.jsx";
import AdminSettings from "./pages/admin/adminSetting.jsx";
import AdminContent from "./pages/admin/admin.jsx";
import SignUp from "./pages/signup.jsx";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Navigate to="/" />}></Route>
				<Route path="/login" element={<LogIn />}></Route>
				<Route path="/signup" element={<SignUp />}></Route>
				<Route
					path="/admin-dashboard"
					element={
						<PrivateRoutes>
							<RoleRoutes requiredRole={["admin"]}>
								<DashboardPage />
							</RoleRoutes>
						</PrivateRoutes>
					}
				>
					<Route index element={<AdminContent />} />
					<Route path="settings" element={<AdminSettings />} />
				</Route>
				<Route
					path="/employee"
					element={
						<PrivateRoutes>
							<RoleRoutes requiredRole={["employee"]}>
								<EmployeeDashboard />
							</RoleRoutes>
						</PrivateRoutes>
					}
				>
					{/* <Route index element={<EmployeeHome />} />
					<Route path="profile" element={<Profile />} /> */}
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
