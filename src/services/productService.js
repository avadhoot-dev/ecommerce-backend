import pool from "../../config/db.js";
const getAllProducts = async () => {
  const result = await pool.query(
    "SELECT products.*, categories.name AS category_name FROM products INNER JOIN categories ON products.category_id = categories.id",
  );
  return result.rows;
};

const getProductById = async (prod_id) => {
  const result = await pool.query(
    `SELECT products.*, categories.name AS category_name FROM products INNER JOIN categories ON products.category_id = categories.id WHERE products.id = $1`,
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

const updateProduct = async (prod_id, updated_data) => {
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
    return "NO_FIELDS";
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
    return null;
  }
  return result.rows[0];
};

const deleteProduct = async (prod_id) => {
  const result = await pool.query(
    `DELETE FROM products WHERE id = $1 RETURNING *`,
    [prod_id],
  );
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
};

export {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
