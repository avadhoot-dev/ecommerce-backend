import pool from "../../config/db.js";
const getAllProducts = async () => {
  const result = await pool.query(
    "SELECT products.*, categories.name AS category_name FROM products INNER JOIN categories ON products.category_id = categories.id",
  );
  return result.rows;
};

const getProductById = async (prod_id) => {
  const result = await pool.query(
    `SELECT * FROM products WHERE products.id = $1`,
    [prod_id],
  );
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
};

const createProduct = async (productData) => {
  const result = await pool.query(
    "INSERT INTO products (name, description, price, stock, category_id) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    [
      productData.name,
      productData.description,
      productData.price,
      productData.stock,
      productData.category_id,
    ],
  );
  return result.rows[0];
};
export { getAllProducts, getProductById, createProduct };
