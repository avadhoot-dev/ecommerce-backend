import express from "express";
import morgan from "morgan";
import requestLogger from "./middleware/logger.js";
import adminAuth from "./middleware/adminAuth.js";
import errorHandler from "./middleware/errorHandler.js";
import pool from "../config/db.js";
import productRoutes from "./routes/productRoutes.js";
const app = express();

app.use(express.json(), morgan("dev"), requestLogger);

app.get("/", (req, res) => {
  res.send("Welcome to the Ecommerce Backend!");
});

app.use("/products", productRoutes);
app.use("/products", productRoutes);
app.use("/products/:id", productRoutes);

app.put("/products/:id", adminAuth, async (req, res, next) => {
  try {
    const prod_id = req.params.id;
    const updated_data = req.body;
    if (updated_data.price !== undefined) {
      if (typeof updated_data.price !== "number" || updated_data.price <= 0) {
        return res
          .status(400)
          .json({ message: "Price must be a positive number" });
      }
    }

    if (updated_data.stock !== undefined) {
      if (!Number.isInteger(updated_data.stock) || updated_data.stock < 0) {
        return res
          .status(400)
          .json({ message: "Stock must be a non-negative integer" });
      }
    }

    if (updated_data.name !== undefined) {
      if (
        typeof updated_data.name !== "string" ||
        updated_data.name.trim() === ""
      ) {
        return res.status(400).json({ message: "Name cannot be empty" });
      }
    }
    if (updated_data.description !== undefined) {
      if (typeof updated_data.description !== "string") {
        return res.status(400).json({
          message: "Description must be a string",
        });
      }
    }
    const fields = [];
    const values = [];
    let index = 1;

    for (const key of ["name", "description", "price", "stock"]) {
      if (updated_data[key] !== undefined) {
        fields.push(`${key} = $${index}`);
        values.push(updated_data[key]);
        index++;
      }
    }
    if (fields.length === 0) {
      return res.status(400).json({ message: "No fields to update" });
    }
    values.push(prod_id);
    const query = `
    UPDATE products
    SET ${fields.join(", ")}
    WHERE id = $${index}
    RETURNING *
  `;
    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

app.delete("/products/:id", adminAuth, async (req, res, next) => {
  try {
    let prod_id = req.params.id;
    const result = await pool.query(
      `DELETE FROM products WHERE id = $1 RETURNING *`,
      [prod_id],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    res.json({
      message: `The product with id = ${prod_id} is deleted`,
      result: result.rows,
    });
  } catch (error) {
    next(error);
  }
});

app.get("/categories", async (req, res, next) => {
  try {
    const result = await pool.query("SELECT * FROM categories");
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

app.use(errorHandler);

export default app;
