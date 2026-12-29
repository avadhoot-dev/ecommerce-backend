import express from "express";
import morgan from "morgan";
import requestLogger from "./middleware/logger.js";
import adminAuth from "./middleware/adminAuth.js";
import errorHandler from "./middleware/errorHandler.js";
import pool from "../config/db.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import addressRoutes from "./routes/addressRoutes.js";
import authRoutes from "./routes/authRoutes.js";
const app = express();

app.use(express.json(), morgan("dev"), requestLogger);

app.get("/", (req, res) => {
  res.send("Welcome to the Ecommerce Backend!");
});

app.use("/products", productRoutes);
app.use("/cart", cartRoutes);

app.use("/addresses", addressRoutes);
app.get("/categories", async (req, res, next) => {
  try {
    const result = await pool.query("SELECT * FROM categories");
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

app.use("/auth", authRoutes);

app.use(errorHandler);

export default app;
