import express from "express";
import adminAuth from "../middleware/adminAuth.js";
import {
  getProducts,
  getProduct,
  createProductController,
} from "../controllers/productController.js";
const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProduct);
router.post("/", adminAuth, createProductController);
export default router;
