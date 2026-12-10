import pool from "../../config/db.js";
import bcrypt from "bcrypt";
import AppError from "../utils/AppError.js";
const createUser = async (username, email, password) => {
  const password_hash = await bcrypt.hash(password, 10);
  try {
    const result = await pool.query(
      `INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING user_id, username, email, user_role, created_at`,
      [username, email, password_hash],
    );
    return result.rows[0];
  } catch (error) {
    if (error.code === "23505") {
      if (error.constraint === "users_username_key") {
        throw new AppError("Username already exists", 409);
      }

      if (error.constraint === "users_email_key") {
        throw new AppError("Email already exists", 409);
      }
    }

    throw error;
  }
};

const authenticateUser = async (email, password) => {
  const result = await pool.query(
    `SELECT  user_id, username, email, password_hash, user_role, created_at FROM users WHERE email = $1`,
    [email],
  );
  const user = result.rows[0];
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }
  const isMatch = await bcrypt.compare(password, user.password_hash);

  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }
  return {
    user_id: user.user_id,
    username: user.username,
    email: user.email,
    user_role: user.user_role,
    created_at: user.created_at,
  };
};

export { createUser, authenticateUser };
