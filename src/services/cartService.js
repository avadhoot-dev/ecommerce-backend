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

export { createCart };
