// backend/routes/favoriteRoutes.js
import express from "express";
import { toggleFavorite, getUserFavorites } from "../controllers/favoriteController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// Toggle favorite (add/remove)
router.post("/toggle", authMiddleware, toggleFavorite);

// Get user's favorites
router.get("/", authMiddleware, getUserFavorites);

export default router;
