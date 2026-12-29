import AppError from "../utils/AppError.js";
import {
  createAddress,
  setDefaultAddress,
  getAllAddress,
  getAddressById,
  updateAddress,
  deleteAddress,
} from "../services/addressService.js";

const createAddressController = async (req, res, next) => {
  try {
    const user_id = req.user.user_id;
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return next(new AppError("Request body is required", 400));
    }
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

const setDefaultAddressController = async (req, res, next) => {
  try {
    const user_id = req.user.user_id;
    const address_id = req.params.id;
    const updatedAddress = await setDefaultAddress(user_id, address_id);
    if (updatedAddress == null) {
      return next(new AppError("Address not found", 404));
    }
    res.status(200).json({
      message: `The address is updated successfully`,
      result: updatedAddress,
    });
  } catch (error) {
    next(error);
  }
};

const getAddresses = async (req, res, next) => {
  try {
    const user_id = req.user.user_id;
    const allAddresses = await getAllAddress(user_id);

    res.status(200).json({
      message: `The following are all your addresses`,
      result: allAddresses,
    });
  } catch (error) {
    next(error);
  }
};

const getAddress = async (req, res, next) => {
  try {
    const user_id = req.user.user_id;
    const address_id = req.params.id;
    const address = await getAddressById(user_id, address_id);

    if (address == null) {
      return next(new AppError("Address not found", 404));
    }
    res.status(200).json({
      message: `The following is your addresses`,
      result: address,
    });
  } catch (error) {
    next(error);
  }
};

const updateAddressController = async (req, res, next) => {
  try {
    const user_id = req.user.user_id;
    const address_id = req.params.id;
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return next(new AppError("Request body is required", 400));
    }
    const updated_data = req.body;

    const updatedAddress = await updateAddress(
      user_id,
      address_id,
      updated_data,
    );
    if (updatedAddress === "NO_FIELDS") {
      return next(new AppError("No fields to update", 400));
    }
    if (updatedAddress === null) {
      return next(new AppError("Address not found", 404));
    }

    res.status(200).json({
      message: `The address is updated successfully `,
      result: updatedAddress,
    });
  } catch (error) {
    next(error);
  }
};

const deleteAddressController = async (req, res, next) => {
  try {
    const user_id = req.user.user_id;
    const address_id = req.params.id;
    const deltedAddress = await deleteAddress(user_id, address_id);
    if (deltedAddress == null) {
      return next(new AppError("Address not found", 404));
    }
    res.json({
      message: `The address with id = ${address_id} is deleted`,
      result: deltedAddress,
    });
  } catch (error) {
    next(error);
  }
};

export {
  createAddressController,
  setDefaultAddressController,
  getAddresses,
  getAddress,
  updateAddressController,
  deleteAddressController,
};
