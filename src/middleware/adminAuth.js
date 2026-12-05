const adminAuth = (req, res, next) => {
  if (req.header("x-user-role") === "admin") {
    next();
  } else {
    res.status(403).json("Authorization needed");
  }
};
export default adminAuth;
