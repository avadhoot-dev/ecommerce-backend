const requestLogger = (req, res, next) => {
  const start = Date.now();
  const time = new Date().toLocaleTimeString();

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `[${time}] ${req.method} ${req.url} - ${res.statusCode} (${duration}ms)`,
    );
  });
  next();
};
export default requestLogger;
