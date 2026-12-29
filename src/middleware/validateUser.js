import AppError from "../utils/AppError.js";

const validateRegister = (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return next(new AppError("Request body is required", 400));
  }
  const { username, email, password } = req.body;

  if (typeof username !== "string" || username.trim() === "") {
    return next(new AppError("Username is required", 400));
  }

  if (typeof email !== "string" || email.trim() === "") {
    return next(new AppError("Email is required", 400));
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return next(new AppError("Invalid email format", 400));
  }

  if (typeof password !== "string" || password.trim() === "") {
    return next(new AppError("Password is required", 400));
  }

  if (password.length < 8) {
    return next(
      new AppError("Password must be at least 8 characters long", 400),
    );
  }
  if (password.length > 72) {
    return next(new AppError("Password must not exceed 72 characters", 400));
  }

  next();
};
const validateLogin = (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return next(new AppError("Request body is required", 400));
  }
  const { email, password } = req.body;

  if (typeof email !== "string" || email.trim() === "") {
    return next(new AppError("Email is required", 400));
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return next(new AppError("Invalid email format", 400));
  }

  if (typeof password !== "string" || password.trim() === "") {
    return next(new AppError("Password is required", 400));
  }

  next();
};
export { validateRegister, validateLogin };
