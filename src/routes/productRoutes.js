import express from "express";
import adminAuth from "../middleware/adminAuth.js";
import authenticateToken from "../middleware/authenticateToken.js";
import {
  validateProductId,
  validateCreateProduct,
  validateUpdateProduct,
} from "../middleware/validateProduct.js";
import {
  getProducts,
  getProduct,
  createProductController,
  updateProductController,
  deleteProductController,
} from "../controllers/productController.js";
const router = express.Router();

router.get("/", authenticateToken, getProducts);
router.get("/:id", authenticateToken, validateProductId, getProduct);
router.post(
  "/",
  authenticateToken,
  adminAuth,
  validateCreateProduct,
  createProductController,
);
router.put(
  "/:id",
  authenticateToken,
  adminAuth,
  validateProductId,
  validateUpdateProduct,
  updateProductController,
);
router.delete(
  "/:id",
  authenticateToken,
  adminAuth,
  validateProductId,
  deleteProductController,
);
export default router;
