import { createCart } from "../services/cartService.js";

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

export { createCartController };
