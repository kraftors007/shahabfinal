// import express from "express";
// import multer from "multer";
// import { createActivity ,getActivities } from "../controllers/activityController.js";

// const router = express.Router();

// // MULTER SETUP — stores locally (you can replace with Cloudinary)
// const upload = multer({ dest: "uploads/" });

// // Upload max 3 images
// router.post("/create", upload.array("images", 3), createActivity);
// router.get("/", getActivities);

// export default router;
import express from "express";
import multer from "multer";
import { createActivity, getActivities } from "../controllers/activityController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// MULTER SETUP — stores locally (can replace with Cloudinary)
const upload = multer({ dest: "uploads/" });

// Upload max 3 images
router.post("/create", authMiddleware, upload.array("images", 3), createActivity);
router.get("/", getActivities);

export default router;
