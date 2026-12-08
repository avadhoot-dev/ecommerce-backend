const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const isOperational = Boolean(err.statusCode);

  console.log(err.stack);

  res.status(statusCode).json({
    status: "error",
    message: isOperational ? err.message : "Internal server error",
  });
};
export default errorHandler;
