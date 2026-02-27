/**
 * The router for authentication
 * @param {}
 * @returns {}
 * @description defines routes for authentication, like login, register, etc.
 * @modifiedDate 2026/1/21
 */
import express from "express";
import { login, signup, verify } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", login);
router.post("/signup", signup);
router.get("/verify", authMiddleware, verify);

// using access token doesn't need authorisation
// meanwhile refresh token (HTTP-only cookie) needs because it's stored in database/server
export default router;
