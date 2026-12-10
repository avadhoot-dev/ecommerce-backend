const adminAuth = (req, res, next) => {
  if (req.user.user_role !== "admin") {
    return res.status(403).json({
      message: "Admin access required",
    });
  }
  next();
};
export default adminAuth;
