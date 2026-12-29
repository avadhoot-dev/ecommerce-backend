const errorHandler = (err, req, res, next) => {
  const postgresErrors = {
    23503: {
      statusCode: 400,
      message: "Invalid reference. Related record does not exist.",
    },
    23505: {
      statusCode: 409,
      message: "A record with this value already exists",
    },
    23502: {
      statusCode: 400,
      message: "A required database field is missing",
    },
    23514: {
      statusCode: 400,
      message: "Invalid data. Check constraint violation.",
    },
    "22P02": {
      statusCode: 400,
      message: "Invalid data format",
    },
  };
  const pgError = postgresErrors[err.code];

  let statusCode = 500;
  let message = "Internal server error";
  let isOperational = false;
  if (pgError) {
    statusCode = pgError.statusCode;
    message = pgError.message;
    isOperational = true;
  } else if (err.statusCode) {
    statusCode = err.statusCode;
    message = err.message;
    isOperational = true;
  }

  console.log(err.stack);

  res.status(statusCode).json({
    status: "error",
    message: message,
  });
};
export default errorHandler;
