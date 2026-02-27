/**
 * The sign up feature
 * @param {}
 * @returns {}
 * @description Implement sign up feature here
 * @modifiedDate 2026/1/21
 */
import CircularProgress from "@mui/material/CircularProgress";
import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import InputAdornment from "@mui/material/InputAdornment";
import OutlinedInput from "@mui/material/OutlinedInput";
import IconButton from "@mui/material/IconButton";

const SignUp = () => {
	const [name, setName] = useState("");
	const [loading, setLoading] = useState(false);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState(false);
	const [errorMessage, setErrorMessage] = useState("");
	const navigate = useNavigate();

	const validateInputs = () => {};
	const handleClickOpen = () => {};

	const handleClickShowPassword = () => setShowPassword((show) => !show);

	const handleSubmit = async (event) => {
		event.preventDefault();

		try {
			setLoading(true);

			const response = await axios.post(
				"http://localhost:5000/api/auth/signup",
				{ name, email, password }
			);

			if (response.data.success) {
				setLoading(false);
				navigate("/login", { replace: true });
			}
		} catch (error) {
			if (error.response && !error.response.data.success) {
				setLoading(false);
				console.log(error.response);
				setError(true);
				setErrorMessage(error.response.data.error);
			} else {
				console.log("server error");
			}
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
						Sign up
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
							<FormLabel htmlFor="email">Name</FormLabel>
							<TextField
								id="name"
								type="text"
								name="name"
								placeholder="Ex. John"
								autoComplete="name"
								required
								fullWidth
								variant="outlined"
								value={name}
								onChange={(e) => setName(e.target.value)}
							/>
						</FormControl>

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

						<Button
							type="submit"
							fullWidth
							variant="contained"
							onClick={validateInputs}
						>
							Sign up
						</Button>

						<Button
							fullWidth
							variant="outlined"
							onClick={() => navigate("/login")}
						>
							Back
						</Button>
					</Box>
				</CardContent>
			</Card>
		</div>
	);
};

export default SignUp;
