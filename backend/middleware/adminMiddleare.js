const admin = (req, res, next) => {
  if (req.user && Array.isArray(req.user.roles) && req.user.roles.includes("admin")) {
    next();
  } else {
    res.status(403).json({ message: "Access denied. Admins only." });
  }
};

module.exports = admin;
