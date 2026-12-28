import express from "express";
import authenticateToken from "../middleware/authenticateToken.js";
import { validateCart } from "../middleware/validateCart.js";
import { createCartController } from "../controllers/cartController.js";
const router = express.Router();
router.post("/items", authenticateToken, validateCart, createCartController);
export default router;
