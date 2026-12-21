import express from "express";
import authenticateToken from "../middleware/authenticateToken.js";

import { createAddressController } from "../controllers/addressController.js";
const router = express.Router();
router.post("/", authenticateToken, createAddressController);
export default router;
