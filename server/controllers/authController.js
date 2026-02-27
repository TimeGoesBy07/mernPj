/**
 * Handles user login requests
 * @param {Object} req - Express request object, expects `email` and `password` in req.body
 * @param {Object} res - Express response object used to send JSON responses
 * @returns {JSON} - Sends a JSON response with success, token, and user info, or an error message
 * @description This function verifies a user's email and password against the database,
 * generates a JWT token if authentication is successful, and sends back the relevant user info.
 *              Handles errors for user not found, wrong password, and server issues.
 * @modifiedDate 2026/1/12
 */
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import bcrypt from "bcrypt";

const login = async (req, res) => {
	try {
		// Extract email and password sent from the frontend
		const { email, password } = req.body;

		// Search for a user in the database with the provided email
		const user = await User.findOne({ email });

		// If no user is found, send a 404 Not Found response
		if (!user) {
			return res.status(404).json({ success: false, error: "User not found!" });
		}

		// Compare the provided password with the hashed password stored in the DB
		const isMatch = await bcrypt.compare(password, user.password);

		// If password does not match, send a 401 Unauthorized response
		if (!isMatch) {
			return res.status(401).json({ success: false, error: "Wrong password!" });
		}

		// If user exists and password matches, create a JWT token
		// The token payload includes the user's ID and role

		// | Feature                | Access Token          		| Refresh Token              |
		// | ---------------------- | ------------------------- | -------------------------- |
		// | Purpose                | Access protected APIs 		| Generate new access tokens |
		// | Lifetime               | Short (5–30 min)      		| Long (days / weeks)        |
		// | Sent on every request  | ✅ Yes                		| ❌ No                      |
		// | Stored on client       | Memory / localStorage 		| HTTP-only cookie           |
		// | Verified by middleware | ✅ Yes                		| ❌ No                      |
		// | If stolen              | Limited damage        		| Very dangerous             |
		// | Stored in DB           | ❌ Usually no         		| ✅ Often yes               |

		const token = jwt.sign(
			{ _id: user._id, role: user.role }, // Payload
			process.env.JWT_KEY, // Secret key from environment variables
			{ expiresIn: "1d" } // Token expiration time
		);

		res.status(200).json({
			success: true,
			token,
			user: {
				_id: user._id,
				name: user.name,
				role: user.role,
			},
		});
	} catch (error) {
		// If any unexpected error occurs (database down, server crash, etc.)
		res.status(500).json({ success: false, error: "Server error" });
	}
};

const verify = (req, res) => {
	return res.status(200).json({ success: true, user: req.user });
};

const signup = async (req, res) => {
	try {
		const { name, email, password } = req.body;

		if (!name || !email || !password) {
			return res.status(400).json({
				success: false,
				error: "All fields are required",
			});
		}

		// 2. Check if user exists
		const existingUser = await User.findOne({ email });
		if (existingUser) {
			return res.status(409).json({
				success: false,
				error: "User already exists",
			});
		}

		// 3. Hash password
		const hashedPassword = await bcrypt.hash(password, 10);

		// 4. Create user
		await User.create({
			name,
			email,
			password: hashedPassword,
		});

		return res.status(201).json({
			success: true,
			message: "Account created successfully",
		});
	} catch (error) {
		res.status(500).json({ success: false, error: "Server error" });
	}
};

export { login, verify, signup };
