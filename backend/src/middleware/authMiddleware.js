import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Verifies the JWT and attaches the authenticated user to req.user
export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    res.status(401);
    return next(new Error("Not authorized, no token provided"));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      res.status(401);
      return next(new Error("Not authorized, user not found"));
    }

    if (user.status === "inactive") {
      res.status(403);
      return next(
        new Error("Your account has been deactivated. Please contact an administrator.")
      );
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401);
    next(new Error("Not authorized, invalid or expired token"));
  }
};
