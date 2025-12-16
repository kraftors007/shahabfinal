// // backend/controllers/favoriteController.js
// import Favorite from "../models/Favorite.js";

// export const toggleFavorite = async (req, res) => {
//   try {
//     const userId = req.user.id; // assuming you use auth middleware
//     const { activityId } = req.body;

//     // Check if exists
//     const existing = await Favorite.findOne({ userId, activityId });

//     if (existing) {
//       // Remove favorite
//       await Favorite.deleteOne({ _id: existing._id });
//       return res.json({ success: true, favorite: false });
//     }

//     // Otherwise create new favorite
//     const fav = await Favorite.create({ userId, activityId });
//     return res.json({ success: true, favorite: true, data: fav });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// export const getUserFavorites = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     const favorites = await Favorite.find({ userId })
//       .populate("activityId");

//     res.json({ success: true, data: favorites });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };
// backend/controllers/favoriteController.js
import Favorite from "../models/Favorite.js";

export const toggleFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { activityId } = req.body;

    const existing = await Favorite.findOne({ userId, activityId });

    if (existing) {
      await Favorite.deleteOne({ _id: existing._id });
    } else {
      await Favorite.create({ userId, activityId });
    }

    // ✅ ALWAYS return updated favorites
    const favorites = await Favorite.find({ userId }).populate("activityId");

    return res.json({
      success: true,
      favorite: !existing,
      data: favorites,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getUserFavorites = async (req, res) => {
  try {
    const userId = req.user.id;

    const favorites = await Favorite.find({ userId }).populate("activityId");

    res.json({ success: true, data: favorites });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
