import {
  createCart,
  getCart,
  deleteCart,
  updateProductQuantity,
  deleteCartProduct,
} from "../services/cartService.js";
import AppError from "../utils/AppError.js";

const createCartController = async (req, res, next) => {
  try {
    const user_id = req.user.user_id;
    const cartFields = req.body;

    const createdCart = await createCart(user_id, cartFields);

    res.status(201).json({
      message: "Product added to cart",
      result: createdCart,
    });
  } catch (error) {
    next(error);
  }
};

const getCartController = async (req, res, next) => {
  try {
    const user_id = req.user.user_id;
    const userCart = await getCart(user_id);
    if (userCart == null) {
      return next(new AppError("Cart not found", 404));
    }
    res.status(200).json({
      message: "Following is your cart",
      result: userCart,
    });
  } catch (error) {
    next(error);
  }
};

const deleteCartProductController = async (req, res, next) => {
  try {
    const user_id = req.user.user_id;
    const prod_id = req.params.id;
    const removedProduct = await deleteCartProduct(user_id, prod_id);
    if (removedProduct == null) {
      return next(new AppError("Product not found", 404));
    }
    res.status(200).json({
      message: `The product with ID: ${prod_id} has been removed from cart`,
      result: removedProduct,
    });
  } catch (error) {
    next(error);
  }
};

const updateProductQuantityController = async (req, res, next) => {
  try {
    const user_id = req.user.user_id;
    const prod_id = req.params.id;
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return next(new AppError("Request body is required", 400));
    }
    const newQuantity = req.body.quantity;

    const updatedQuantity = await updateProductQuantity(
      newQuantity,
      prod_id,
      user_id,
    );
    if (updatedQuantity == null) {
      return next(new AppError("Product not found", 404));
    }
    res.status(200).json({
      message: `Following is the updated quantity of the product with ID: ${prod_id}`,
      result: updatedQuantity,
    });
  } catch (error) {
    next(error);
  }
};

const deleteCartController = async (req, res, next) => {
  try {
    const user_id = req.user.user_id;
    const deletedCart = await deleteCart(user_id);
    if (deletedCart == null) {
      return next(new AppError("Cart not found", 404));
    }
    res.status(200).json({
      message: `The cart with user_id: ${user_id}, is deleted`,
      result: deletedCart,
    });
  } catch (error) {
    next(error);
  }
};
export {
  createCartController,
  getCartController,
  updateProductQuantityController,
  deleteCartProductController,
  deleteCartController,
};
