/**
 * The log in feature
 * @param {}
 * @returns {}
 * @description Implement log in feature here
 * @modifiedDate 2026/1/21
 */
import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Divider from "@mui/material/Divider";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import Link from "@mui/material/Link";
import { Link as RouterLink } from "react-router-dom";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import { GoogleIcon, FacebookIcon } from "../assets/icons.jsx";
import CardContent from "@mui/material/CardContent";
import axios from "axios";
import { useAuth } from "../context/authContext.jsx";
import { useNavigate } from "react-router-dom";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import InputAdornment from "@mui/material/InputAdornment";
import OutlinedInput from "@mui/material/OutlinedInput";
import IconButton from "@mui/material/IconButton";
import CircularProgress from "@mui/material/CircularProgress";

function LogIn() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState(false);
	const [errorMessage, setErrorMessage] = useState("");
	const [loading, setLoading] = useState(false);
	const [rememberMe, setRememberMe] = useState(false);

	const { login } = useAuth();
	const navigate = useNavigate();

	const validateInputs = () => {};
	const handleClickOpen = () => {};

	const handleClickShowPassword = () => setShowPassword((show) => !show);

	const handleSubmit = async (event) => {
		event.preventDefault();

		try {
			setLoading(true);

			const response = await axios.post(
				"http://localhost:5000/api/auth/login",
				{ email, password }
			);

			if (response.data.success) {
				if (rememberMe) {
					localStorage.setItem("token", response.data.token);
				} else {
					sessionStorage.setItem("token", response.data.token);
				}

				login(response.data.user);
				localStorage.setItem("token", response.data.token);

				if (response.data.user.role === "admin") {
					navigate("/admin-dashboard");
				} else {
					navigate("/employee-dashboard");
				}
			}
		} catch (error) {
			if (error.response) {
				setError(true);
				setErrorMessage(error.response.data?.error || "Login failed");
			} else {
				setError(true);
				setErrorMessage("Network or server error");
			}
		} finally {
			setLoading(false);
		}
	};

	if (loading) {
		return (
			<Box
				sx={{
					minHeight: "100vh",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<CircularProgress />
			</Box>
		);
	}

	return (
		<div
			style={{
				alignItems: "center",
				display: "flex",
				justifyContent: "center",
			}}
		>
			<Card variant="outlined" sx={{ minWidth: 375, m: 2 }}>
				<CardContent>
					<Typography
						component="h1"
						variant="h4"
						sx={{ width: "100%", fontSize: "clamp(2rem, 10vw, 2.15rem)" }}
					>
						Sign in
					</Typography>
					<Box
						component="form"
						onSubmit={handleSubmit}
						noValidate
						sx={{
							display: "flex",
							flexDirection: "column",
							width: "100%",
							gap: 2,
							marginTop: 2,
						}}
					>
						<FormControl>
							<FormLabel htmlFor="email">Email</FormLabel>
							<TextField
								id="email"
								type="email"
								name="email"
								placeholder="your@email.com"
								autoComplete="email"
								required
								fullWidth
								variant="outlined"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
							/>
						</FormControl>

						<FormControl>
							<FormLabel htmlFor="password">Password</FormLabel>
							<OutlinedInput
								id="outlined-adornment-password"
								placeholder="••••••••••••"
								type={showPassword ? "text" : "password"}
								endAdornment={
									<InputAdornment position="end">
										<IconButton
											aria-label={
												showPassword
													? "hide the password"
													: "display the password"
											}
											onClick={handleClickShowPassword}
											edge="end"
										>
											{showPassword ? <VisibilityOff /> : <Visibility />}
										</IconButton>
									</InputAdornment>
								}
								value={password}
								onChange={(e) => setPassword(e.target.value)}
							/>
						</FormControl>
						{error && <p>{errorMessage}</p>}

						<FormControlLabel
							control={
								<Checkbox
									value="remember"
									onChange={(e) => setRememberMe(e.target.checked)}
									color="primary"
								/>
							}
							label="Remember me"
						/>
						<Button
							type="submit"
							fullWidth
							variant="contained"
							onClick={validateInputs}
						>
							Sign in
						</Button>
						<Link
							component="button"
							type="button"
							onClick={handleClickOpen}
							variant="body2"
							sx={{ alignSelf: "center" }}
						>
							Forgot your password?
						</Link>
					</Box>
					<Divider>or</Divider>
					<Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
						<Button
							fullWidth
							variant="outlined"
							onClick={() => alert("Sign in with Google")}
							startIcon={<GoogleIcon />}
						>
							Sign in with Google
						</Button>
						<Button
							fullWidth
							variant="outlined"
							onClick={() => alert("Sign in with Facebook")}
							startIcon={<FacebookIcon />}
						>
							Sign in with Facebook
						</Button>
						<Typography sx={{ textAlign: "center" }}>
							Don&apos;t have an account?{" "}
							<Link
								component={RouterLink}
								to="/signup"
								variant="body2"
								sx={{ alignSelf: "center" }}
							>
								Sign up
							</Link>
						</Typography>
					</Box>
				</CardContent>
			</Card>
		</div>
	);
}

export default LogIn;
