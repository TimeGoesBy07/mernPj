/**
 * Middleware authentication
 * @param {}
 * @returns {}
 * @description Verify authenticated users
 * @modifiedDate 2026/1/20
 */
import jwt from "jsonwebtoken";
import User from "../models/user.js";

// Middleware function to verify authenticated users
const VerifyUser = async (req, res, next) => {
	try {
		// Get the token from the Authorization header
		// Expected format: "Bearer <token>"
		const token = req.headers.authorization.split(" ")[1];

		// If token is not provided, return an error response
		if (!token) {
			return res
				.status(400)
				.json({ success: false, error: "Token is not provided" });
		}

		// Verify the token using the secret key
		// If valid, it returns the decoded payload (e.g. user ID)
		const decoded = jwt.verify(token, process.env.JWT_KEY);

		// If decoding fails, the token is invalid
		if (!decoded) {
			return res
				.status(404)
				.json({ success: false, error: "Token is invalid" });
		}

		// Find the user in the database using ID from decoded token
		// Exclude the password field for security
		const user = await User.findById({ _id: decoded._id }).select("-password");

		// If no user is found, return error
		if (!user) {
			return res
				.status(404)
				.json({ success: false, error: "User not found" });
		}

		// Attach user data to the request object
		// This allows access to user info in next middleware or route
		req.user = user;

		// Call next() to continue to the protected route
		next();
	} catch (error) {
		// Handle any errors such as invalid token or server issues
		return res
			.status(500)
			.json({ success: false, error: "Server error" });
	}
};

export default VerifyUser;
