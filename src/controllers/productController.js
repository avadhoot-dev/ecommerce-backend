import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService.js";
import AppError from "../utils/AppError.js";
const getProducts = async (req, res, next) => {
  try {
    const productDatas = await getAllProducts();
    res.json(productDatas);
  } catch (error) {
    next(error);
  }
};

const getProduct = async (req, res, next) => {
  try {
    const prod_id = req.params.id;
    const productData = await getProductById(prod_id);
    if (productData == null) {
      return next(new AppError("Product not found", 404));
    }
    res.json(productData);
  } catch (error) {
    next(error);
  }
};

const createProductController = async (req, res, next) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return next(new AppError("Request body is required", 400));
    }
    const productData = req.body;

    const createdProduct = await createProduct(productData);
    res.status(201).json({
      message: `The product is added successfully`,
      result: createdProduct,
    });
  } catch (error) {
    next(error);
  }
};

const updateProductController = async (req, res, next) => {
  try {
    const prod_id = req.params.id;
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return next(new AppError("Request body is required", 400));
    }
    const updated_data = req.body;

    const updatedProduct = await updateProduct(prod_id, updated_data);
    if (updatedProduct === "NO_FIELDS") {
      return next(new AppError("No fields to update", 400));
    }
    if (updatedProduct === null) {
      return next(new AppError("Product not found", 404));
    }

    res.status(200).json({
      message: `The product is updated successfully`,
      result: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
};

const deleteProductController = async (req, res, next) => {
  try {
    const prod_id = req.params.id;
    const deltedProduct = await deleteProduct(prod_id);
    if (deltedProduct == null) {
      return next(new AppError("Product not found", 404));
    }
    res.json({
      message: `The product with id = ${prod_id} is deleted`,
      result: deltedProduct,
    });
  } catch (error) {
    next(error);
  }
};

export {
  getProducts,
  getProduct,
  createProductController,
  updateProductController,
  deleteProductController,
};
