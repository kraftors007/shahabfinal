// backend/models/Favorite.js
import mongoose from "mongoose";

const FavoriteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    activityId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Activity",
      required: true,
    },
  },
  { timestamps: true }
);

// Prevent duplicates (same user liking same activity twice)
FavoriteSchema.index({ userId: 1, activityId: 1 }, { unique: true });

export default mongoose.model("Favorite", FavoriteSchema);
