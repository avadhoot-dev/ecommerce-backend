import express from "express";
import authenticateToken from "../middleware/authenticateToken.js";
import {
  validateAddressId,
  validateCreateAddress,
  validateUpdateAddress,
} from "../middleware/validateAddress.js";
import {
  createAddressController,
  setDefaultAddressController,
  getAddress,
  getAddresses,
  updateAddressController,
  deleteAddressController,
} from "../controllers/addressController.js";
const router = express.Router();
router.post(
  "/",
  authenticateToken,
  validateCreateAddress,
  createAddressController,
);
router.get("/", authenticateToken, getAddresses);
router.get("/:id", authenticateToken, validateAddressId, getAddress);
router.put(
  "/:id",
  authenticateToken,
  validateAddressId,
  validateUpdateAddress,
  updateAddressController,
);
router.patch(
  "/:id/default",
  authenticateToken,
  validateAddressId,
  setDefaultAddressController,
);

router.delete(
  "/:id",
  authenticateToken,
  validateAddressId,
  deleteAddressController,
);
export default router;
