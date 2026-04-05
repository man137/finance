import mongoose from "mongoose";

export const getUserObjectId = (req) => {
  if (!req.user || !req.user.id) {
    throw new Error("User ID not found in request");
  }
  return new mongoose.Types.ObjectId(req.user.id);
};

export const isOwner = (recordUserId, reqUserId) => {
  return recordUserId.toString() === reqUserId.toString();
};

