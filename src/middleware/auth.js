import mongoose from "mongoose";

export const mockAuth = (req, res, next) => {
  req.user = {
    id: "507f1f77bcf86cd799439011",
    _id: new mongoose.Types.ObjectId("507f1f77bcf86cd799439011"),
    role: "admin" 
  };
  next();
};
export const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
};