/**
 * Global authentication context provider for the React application.
 * @param {}
 * @returns {}
 * @description
 * - Verify JWT token on application load
 * - Store authenticated user data
 * - Provide login and logout functionality
 * - Manage authentication loading state
 * @modifiedDate 2026/1/21
 */
import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";

// Create a context to store authentication-related data
const userContext = createContext();

// A provider component that wraps the app
const AuthContext = ({ children }) => {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);

	// Runs once when the app loads to verify the user
	useEffect(() => {
		const verifyUser = async () => {
			try {
				// Get token from localStorage
				const token =
					localStorage.getItem("token") || sessionStorage.getItem("token");

				// If token exists, verify it with backend
				if (token) {
					const response = await axios.get(
						"http://localhost:5000/api/auth/verify",
						{
							headers: {
								// Send token in Authorization header
								Authorization: `Bearer ${token}`,
							},
						}
					);

					// If token is valid, store user data in state
					if (response.data.success) {
						setUser(response.data.user);
					}
				} else {
					setUser(null);
				}
			} catch (error) {
				// If token is invalid or request fails, log user out
				if (error.response && !error.response.data.error) {
					setUser(null);
				}
			} finally {
				setLoading(false);
			}
		};

		verifyUser();
	}, []);

	// Sets user data after successful login
	const login = (user) => {
		setUser(user);
	};

	// Clears user data and removes token on logout
	const logout = () => {
		setUser(null);
		localStorage.removeItem("token");
	};

	// Provide auth data and functions to the entire app
	return (
		<userContext.Provider value={{ user, login, logout, loading }}>
			{children}
		</userContext.Provider>
	);
};

// Custom hook to easily access authentication context
export const useAuth = () => useContext(userContext);

// Export AuthContext to wrap the app
export default AuthContext;
