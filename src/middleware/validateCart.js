import AppError from "../utils/AppError.js";

const validateCart = (req, res, next) => {
  const allowedFields = ["product_id", "quantity"];
  const cartFields = req.body;

  // 1. Request body must not be empty
  if (!cartFields || Object.keys(cartFields).length === 0) {
    return next(new AppError("Request body cannot be empty", 400));
  }

  // 2. Only allow product_id and quantity
  const submittedFields = Object.keys(cartFields);

  const hasUnauthorizedField = submittedFields.some(
    (field) => !allowedFields.includes(field),
  );

  if (hasUnauthorizedField) {
    return next(new AppError("Unauthorized fields in request body", 400));
  }

  // 3. Both fields are required
  if (
    cartFields.product_id === undefined ||
    cartFields.quantity === undefined
  ) {
    return next(new AppError("Both product_id and quantity are required", 400));
  }

  // 4. product_id must be a positive integer
  if (!Number.isInteger(cartFields.product_id) || cartFields.product_id <= 0) {
    return next(new AppError("product_id must be a positive integer", 400));
  }

  // 5. quantity must be a positive integer
  if (!Number.isInteger(cartFields.quantity) || cartFields.quantity <= 0) {
    return next(new AppError("quantity must be a positive integer", 400));
  }

  next();
};

const validateQuantity = (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return next(new AppError("Request body is required", 400));
  }
  const newQuantity = req.body.quantity;
  if (newQuantity === undefined) {
    return next(new AppError("Quantity is required", 400));
  }

  if (!Number.isInteger(newQuantity) || newQuantity <= 0) {
    return next(new AppError("quantity must be a positive integer", 400));
  }
  next();
};

export { validateCart, validateQuantity };
