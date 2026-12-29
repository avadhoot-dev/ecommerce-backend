import AppError from "../utils/AppError.js";

const validateProductId = (req, res, next) => {
  const prod_id = Number(req.params.id);

  if (!Number.isInteger(prod_id) || prod_id <= 0) {
    return next(new AppError("Invalid product ID", 400));
  }

  next();
};

const validateCreateProduct = (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return next(new AppError("Request body is required", 400));
  }
  const productData = req.body;

  if (
    typeof productData.name !== "string" ||
    !productData.name.trim() ||
    typeof productData.description !== "string" ||
    !productData.description.trim() ||
    !Number.isFinite(productData.price) ||
    productData.price <= 0 ||
    !Number.isInteger(productData.stock) ||
    productData.stock < 0 ||
    !Number.isInteger(productData.category_id) ||
    productData.category_id <= 0
  ) {
    return next(new AppError("Incorrect data sent", 400));
  }
  next();
};

const validateUpdateProduct = (req, res, next) => {
  const allowedFields = ["name", "description", "price", "stock"];
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return next(new AppError("Request body is required", 400));
  }
  const submittedFields = Object.keys(req.body);

  const hasUnauthorizedField = submittedFields.some((field) => {
    return !allowedFields.includes(field);
  });
  if (hasUnauthorizedField) {
    return next(new AppError("Unauthorized fields in request body", 400));
  }

  const updated_data = req.body;
  if (updated_data.price !== undefined) {
    if (typeof updated_data.price !== "number" || updated_data.price <= 0) {
      return next(new AppError("Price must be a positive number", 400));
    }
  }

  if (updated_data.stock !== undefined) {
    if (!Number.isInteger(updated_data.stock) || updated_data.stock < 0) {
      return next(new AppError("Stock must be a non-negative integer", 400));
    }
  }

  if (updated_data.name !== undefined) {
    if (
      typeof updated_data.name !== "string" ||
      updated_data.name.trim() === ""
    ) {
      return next(new AppError("Name cannot be empty", 400));
    }
  }
  if (updated_data.description !== undefined) {
    if (typeof updated_data.description !== "string") {
      return next(new AppError("Description must be a string", 400));
    }
    if (
      updated_data.description.length === 0 ||
      updated_data.description.trim().length === 0
    ) {
      return next(new AppError("Description cannot be empty", 400));
    }
  }

  next();
};
export { validateProductId, validateCreateProduct, validateUpdateProduct };
