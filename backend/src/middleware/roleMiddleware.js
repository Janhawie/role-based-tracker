// Restricts access to the given roles. Must run after `protect`.
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403);
      return next(new Error("Access denied: insufficient permissions"));
    }
    next();
  };
};

export const adminOnly = authorizeRoles("admin");
