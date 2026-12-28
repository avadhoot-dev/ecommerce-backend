import express from "express";
import authenticateToken from "../middleware/authenticateToken.js";
import { validateCart, validateQuantity } from "../middleware/validateCart.js";
import { validateProductId } from "../middleware/validateProduct.js";
import {
  createCartController,
  getCartController,
  updateProductQuantityController,
  deleteCartProductController,
  deleteCartController,
} from "../controllers/cartController.js";
const router = express.Router();
router.post("/items", authenticateToken, validateCart, createCartController);
router.get("/", authenticateToken, getCartController);
router.patch(
  "/items/:id",
  authenticateToken,
  validateProductId,
  validateQuantity,
  updateProductQuantityController,
);
router.delete(
  "/items/:id",
  authenticateToken,
  validateProductId,
  deleteCartProductController,
);
router.delete("/", authenticateToken, deleteCartController);
export default router;
