import express from "express";
import adminAuth from "../middleware/adminAuth.js";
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

router.get("/", getProducts);
router.get("/:id", validateProductId, getProduct);
router.post("/", adminAuth, validateCreateProduct, createProductController);
router.put(
  "/:id",
  adminAuth,
  validateProductId,
  validateUpdateProduct,
  updateProductController,
);
router.delete("/:id", adminAuth, validateProductId, deleteProductController);
export default router;
