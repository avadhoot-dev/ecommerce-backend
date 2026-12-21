import { createAddress } from "../services/addressService.js";

const createAddressController = async (req, res, next) => {
  try {
    const user_id = req.user.user_id;
    const addressFields = req.body;
    const createdAddress = await createAddress(addressFields, user_id);
    res.status(201).json({
      message: `The address is added successfully`,
      result: createdAddress,
    });
  } catch (error) {
    next(error);
  }
};

export { createAddressController };
