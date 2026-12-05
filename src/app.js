import express from "express";
import morgan from "morgan";
import requestLogger from "./middleware/logger.js";
import adminAuth from "./middleware/adminAuth.js";
import errorHandler from "./middleware/errorHandler.js";
import pool from "../config/db.js";
const app = express();

app.use(express.json(), morgan("dev"), requestLogger);
app.get("/", (req, res) => {
  res.send("Welcome to the Ecommerce Backend!");
});

app.get("/products", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT products.*, categories.name AS category_name FROM products INNER JOIN categories ON products.category_id = categories.id",
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.post("/products", adminAuth, async (req, res) => {
  try {
    const product = req.body;
    if (
      typeof product.name !== "string" ||
      !product.name.trim() ||
      typeof product.description !== "string" ||
      !product.description.trim() ||
      !Number.isFinite(product.price) ||
      product.price <= 0 ||
      !Number.isInteger(product.stock) ||
      product.stock < 0 ||
      !Number.isInteger(product.category_id) ||
      product.category_id <= 0
    ) {
      return res.status(400).json({
        message: "Incorrect data sent",
      });
    }

    const result = await pool.query(
      "INSERT INTO products (name, description, price, stock, category_id) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [
        product.name,
        product.description,
        product.price,
        product.stock,
        product.category_id,
      ],
    );
    res.status(201).json({
      message: `The product is added successfully`,
      result: result.rows[0],
    });
  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    let prod_id = req.params.id;
    const result = await pool.query(
      `SELECT * FROM products WHERE products.id = $1`,
      [prod_id],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

app.put("/products/:id", async (req, res) => {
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
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.delete("/products/:id", async (req, res) => {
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
  } catch {
    res.status(404).json({ message: "Not found" });
  }
});

app.get("/categories", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM categories");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/test-err", (req, res, next) => {
  const error = new Error("Test error triggered!");
  next(error);
});

app.use(errorHandler);

export default app;
