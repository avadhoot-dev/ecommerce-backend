import express from "express";
import authLimiter from "../middleware/authLimiter.js";
import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
} from "../controllers/authController.js";
import { validateRegister, validateLogin } from "../middleware/validateUser.js";
import authenticateToken from "../middleware/authenticateToken.js";
const router = express.Router();

router.post("/register", authLimiter, validateRegister, registerUser);
router.post("/login", authLimiter, validateLogin, loginUser);
router.get("/me", authenticateToken, getCurrentUser);
router.post("/logout", authenticateToken, logoutUser);
export default router;
