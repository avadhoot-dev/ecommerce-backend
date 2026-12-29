import AppError from "../utils/AppError.js";
const validateAddressId = (req, res, next) => {
  const address_id = Number(req.params.id);

  if (!Number.isInteger(address_id) || address_id <= 0) {
    return next(new AppError("Invalid address ID", 400));
  }

  next();
};

const validateCreateAddress = (req, res, next) => {
  const allowedFields = [
    "full_name",
    "phone_number",
    "address_line",
    "city",
    "state",
    "postal_code",
    "country",
  ];
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return next(new AppError("Invalid request body", 400));
  }
  const submittedFields = Object.keys(req.body);
  const isValid = allowedFields.every((field) =>
    submittedFields.includes(field),
  );
  if (!isValid) {
    return next(new AppError("All fields are required", 400));
  }

  const hasUnauthorizedField = submittedFields.some((field) => {
    return !allowedFields.includes(field);
  });
  if (hasUnauthorizedField) {
    return next(new AppError("Unauthorized fields in request body", 400));
  }
  const addressFields = req.body;
  if (addressFields.full_name !== undefined) {
    if (
      typeof addressFields.full_name !== "string" ||
      addressFields.full_name.trim() === ""
    ) {
      return next(new AppError("Full name cannot be empty", 400));
    }
    if (addressFields.full_name.length > 150) {
      return next(
        new AppError("Full name must be 150 characters or fewer", 400),
      );
    }
  }

  const phoneNumber = addressFields.phone_number;

  if (typeof phoneNumber !== "string" || phoneNumber.trim() === "") {
    return next(
      new AppError(
        "Phone number is required and must be a non-empty string",
        400,
      ),
    );
  }

  if (phoneNumber.trim().length > 20) {
    return next(
      new AppError("Phone number must be 20 characters or fewer", 400),
    );
  }
  if (addressFields.address_line !== undefined) {
    if (
      typeof addressFields.address_line !== "string" ||
      addressFields.address_line.trim() === ""
    ) {
      return next(new AppError("Address line cannot be empty", 400));
    }
    if (addressFields.address_line.length > 250) {
      return next(
        new AppError("Address line must be 250 characters or fewer", 400),
      );
    }
  }

  if (addressFields.city !== undefined) {
    if (
      typeof addressFields.city !== "string" ||
      addressFields.city.trim() === ""
    ) {
      return next(new AppError("City cannot be empty", 400));
    }
    if (addressFields.city.length > 50) {
      return next(new AppError("City must be 50 characters or fewer", 400));
    }
  }

  if (addressFields.state !== undefined) {
    if (
      typeof addressFields.state !== "string" ||
      addressFields.state.trim() === ""
    ) {
      return next(new AppError("State cannot be empty", 400));
    }
    if (addressFields.state.length > 50) {
      return next(new AppError("State must be 50 characters or fewer", 400));
    }
  }

  if (addressFields.postal_code !== undefined) {
    if (
      typeof addressFields.postal_code !== "string" ||
      addressFields.postal_code.trim() === ""
    ) {
      return next(new AppError("Postal code cannot be empty", 400));
    }
    if (addressFields.postal_code.length > 20) {
      return next(
        new AppError("Postal code must be 20 characters or fewer", 400),
      );
    }
  }

  if (addressFields.country !== undefined) {
    if (
      typeof addressFields.country !== "string" ||
      addressFields.country.trim() === ""
    ) {
      return next(new AppError("Country cannot be empty", 400));
    }
    if (addressFields.country.length > 50) {
      return next(new AppError("Country must be 50 characters or fewer", 400));
    }
  }

  next();
};

const validateUpdateAddress = (req, res, next) => {
  const allowedFields = [
    "full_name",
    "phone_number",
    "address_line",
    "city",
    "state",
    "postal_code",
    "country",
  ];
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return next(new AppError("Request body is required", 400));
  }
  const submittedFields = Object.keys(req.body);

  if (submittedFields.length === 0) {
    return next(
      new AppError("At least one field must be provided to update", 400),
    );
  }

  const hasUnauthorizedField = submittedFields.some((field) => {
    return !allowedFields.includes(field);
  });
  if (hasUnauthorizedField) {
    return next(new AppError("Unauthorized fields in request body", 400));
  }

  const updated_data = req.body;

  if (updated_data.full_name !== undefined) {
    if (
      typeof updated_data.full_name !== "string" ||
      updated_data.full_name.trim() === ""
    ) {
      return next(new AppError("Full name cannot be empty", 400));
    }
    if (updated_data.full_name.length > 150) {
      return next(
        new AppError("Full name must be 150 characters or fewer", 400),
      );
    }
  }

  if (updated_data.phone_number !== undefined) {
    if (updated_data.phone_number !== null) {
      if (
        typeof updated_data.phone_number !== "string" ||
        updated_data.phone_number.trim() === ""
      ) {
        return next(
          new AppError("Phone number must be a non-empty string or null", 400),
        );
      }
      if (updated_data.phone_number.length > 20) {
        return next(
          new AppError("Phone number must be 20 characters or fewer", 400),
        );
      }
    }
  }

  if (updated_data.address_line !== undefined) {
    if (
      typeof updated_data.address_line !== "string" ||
      updated_data.address_line.trim() === ""
    ) {
      return next(new AppError("Address line cannot be empty", 400));
    }
    if (updated_data.address_line.length > 250) {
      return next(
        new AppError("Address line must be 250 characters or fewer", 400),
      );
    }
  }

  if (updated_data.city !== undefined) {
    if (
      typeof updated_data.city !== "string" ||
      updated_data.city.trim() === ""
    ) {
      return next(new AppError("City cannot be empty", 400));
    }
    if (updated_data.city.length > 50) {
      return next(new AppError("City must be 50 characters or fewer", 400));
    }
  }

  if (updated_data.state !== undefined) {
    if (
      typeof updated_data.state !== "string" ||
      updated_data.state.trim() === ""
    ) {
      return next(new AppError("State cannot be empty", 400));
    }
    if (updated_data.state.length > 50) {
      return next(new AppError("State must be 50 characters or fewer", 400));
    }
  }

  if (updated_data.postal_code !== undefined) {
    if (
      typeof updated_data.postal_code !== "string" ||
      updated_data.postal_code.trim() === ""
    ) {
      return next(new AppError("Postal code cannot be empty", 400));
    }
    if (updated_data.postal_code.length > 20) {
      return next(
        new AppError("Postal code must be 20 characters or fewer", 400),
      );
    }
  }

  if (updated_data.country !== undefined) {
    if (
      typeof updated_data.country !== "string" ||
      updated_data.country.trim() === ""
    ) {
      return next(new AppError("Country cannot be empty", 400));
    }
    if (updated_data.country.length > 50) {
      return next(new AppError("Country must be 50 characters or fewer", 400));
    }
  }

  next();
};

export { validateAddressId, validateCreateAddress, validateUpdateAddress };
