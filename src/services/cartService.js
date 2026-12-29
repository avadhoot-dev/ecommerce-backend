import pool from "../../config/db.js";
import AppError from "../utils/AppError.js";
const createCart = async (user_id, cartFields) => {
  const client = await pool.connect();
  let rollbackError;
  try {
    await client.query("BEGIN");
    const productResult = await client.query(
      "SELECT id, stock FROM products WHERE id = $1 FOR UPDATE",
      [cartFields.product_id],
    );
    if (productResult.rows.length === 0) {
      throw new AppError("Product not found", 404);
    }
    if (!Number.isInteger(cartFields.quantity) || cartFields.quantity <= 0) {
      throw new AppError("Quantity must be a positive integer", 400);
    }

    const availableStock = productResult.rows[0].stock;
    const cartResult = await client.query(
      `INSERT INTO carts (user_id)
   VALUES ($1)
   ON CONFLICT (user_id)
   DO UPDATE SET user_id = EXCLUDED.user_id
   RETURNING cart_id`,
      [user_id],
    );

    const cart_id = cartResult.rows[0].cart_id;
    let cartItemData;
    const cartItemResult = await client.query(
      "SELECT product_id, quantity FROM cart_items WHERE cart_id = $1 AND product_id = $2",
      [cart_id, cartFields.product_id],
    );
    const currentQuantity =
      cartItemResult.rows.length > 0 ? cartItemResult.rows[0].quantity : 0;

    const totalQuantity = currentQuantity + cartFields.quantity;

    if (totalQuantity > availableStock) {
      throw new AppError(
        `Insufficient stock. Available stock: ${availableStock}`,
        409,
      );
    }
    if (cartItemResult.rows.length > 0) {
      const updatedCartItem = await client.query(
        "UPDATE cart_items SET quantity = quantity + $1 WHERE cart_id = $2 and product_id = $3 RETURNING *",
        [cartFields.quantity, cart_id, cartFields.product_id],
      );
      cartItemData = updatedCartItem.rows[0];
    } else {
      const createdCartItem = await client.query(
        "INSERT INTO cart_items (product_id, cart_id, quantity) VALUES ($1, $2, $3) RETURNING *",
        [cartFields.product_id, cart_id, cartFields.quantity],
      );
      cartItemData = createdCartItem.rows[0];
    }
    await client.query("COMMIT");
    return cartItemData;
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (err) {
      rollbackError = err;
      console.error("Rollback failed:", err);
    }
    throw error;
  } finally {
    client.release(rollbackError);
  }
};

const getCart = async (user_id) => {
  const getCartId = await pool.query(
    "SELECT cart_id FROM carts WHERE user_id = $1",
    [user_id],
  );

  if (getCartId.rows.length === 0) {
    return [];
  }
  const cart_id = getCartId.rows[0].cart_id;
  const result = await pool.query(
    "SELECT ci.cart_item_id, ci.cart_id, ci.product_id, p.name AS product_name, p.price, ci.quantity, ci.created_at, ci.updated_at FROM cart_items ci JOIN products p ON ci.product_id = p.id WHERE ci.cart_id = $1",
    [cart_id],
  );
  if (result.rows.length === 0) {
    return [];
  }
  return result.rows;
};

const deleteCartProduct = async (user_id, prod_id) => {
  const result = await pool.query(
    "DELETE FROM cart_items ci USING carts c WHERE ci.cart_id = c.cart_id AND c.user_id = $1 AND ci.product_id = $2 RETURNING ci.*",
    [user_id, prod_id],
  );
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
};

const updateProductQuantity = async (newQuantity, prod_id, user_id) => {
  const client = await pool.connect();
  let rollbackError;
  try {
    await client.query("BEGIN");

    // 1. Lock the product row and get available stock
    const stockResult = await client.query(
      "SELECT stock FROM products WHERE id = $1 FOR UPDATE",
      [prod_id],
    );

    if (stockResult.rows.length === 0) {
      throw new AppError("Product not found", 404);
    }

    // 2. Check whether this product belongs to user's cart
    const cartItemResult = await client.query(
      `SELECT ci.cart_item_id
       FROM cart_items ci
       JOIN carts c ON ci.cart_id = c.cart_id
       WHERE c.user_id = $1 AND ci.product_id = $2`,
      [user_id, prod_id],
    );

    if (cartItemResult.rows.length === 0) {
      await client.query("COMMIT");
      return null;
    }

    // 3. Validate available stock
    const availableStock = stockResult.rows[0].stock;

    if (newQuantity > availableStock) {
      throw new AppError(
        `Insufficient stock. Available stock: ${availableStock}`,
        409,
      );
    }

    // 4. Update cart item quantity
    const result = await client.query(
      `UPDATE cart_items ci
       SET quantity = $1
       FROM carts c
       WHERE ci.cart_id = c.cart_id
       AND c.user_id = $2
       AND ci.product_id = $3
       RETURNING ci.*`,
      [newQuantity, user_id, prod_id],
    );

    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (err) {
      rollbackError = err;
      console.error("Rollback failed:", err);
    }

    throw error;
  } finally {
    client.release(rollbackError);
  }
};

const deleteCart = async (user_id) => {
  const result = await pool.query(
    "DELETE FROM carts WHERE user_id = $1 RETURNING *",
    [user_id],
  );
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows;
};
export {
  createCart,
  getCart,
  deleteCart,
  updateProductQuantity,
  deleteCartProduct,
};
