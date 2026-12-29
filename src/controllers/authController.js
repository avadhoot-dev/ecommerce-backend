import jwt from "jsonwebtoken";
import { createUser, authenticateUser } from "../services/authService.js";
const registerUser = async (req, res, next) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return next(new AppError("Request body is required", 400));
    }
    const { username, email, password } = req.body;

    const user = await createUser(username, email, password);
    return res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    return next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return next(new AppError("Request body is required", 400));
    }
    const { email, password } = req.body;

    const user = await authenticateUser(email, password);
    const token = jwt.sign(
      {
        user_id: user.user_id,
        user_role: user.user_role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN,
      },
    );
    return res.status(200).json({
      message: "User logged in successfully",
      token,
      user,
    });
  } catch (error) {
    return next(error);
  }
};
const getCurrentUser = (req, res) => {
  return res.status(200).json({
    message: "User profile fetched successfully",
    user: req.user,
  });
};
const logoutUser = async (req, res, next) => {
  return res.status(200).json({
    message: "User logged out successfully",
  });
};
export { registerUser, loginUser, getCurrentUser, logoutUser };
