import {
  getAllProducts,
  getProductById,
  createProduct,
} from "../services/productService.js";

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
      return res.status(404).json({
        message: "Product not found",
      });
    }
    res.json(productData);
  } catch (error) {
    next(error);
  }
};

const createProductController = async (req, res, next) => {
  try {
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
      return res.status(400).json({
        message: "Incorrect data sent",
      });
    }

    const createdProduct = await createProduct(productData);
    res.status(201).json({
      message: `The product is added successfully`,
      result: createdProduct,
    });
  } catch (error) {
    next(error);
  }
};

export { getProducts, getProduct, createProductController };
