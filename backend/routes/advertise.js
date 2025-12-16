import express from "express";
import { submitAdvertiseForm } from "../controllers/advertiseController.js";

const router = express.Router();

// POST /api/advertise
router.post("/", submitAdvertiseForm);

export default router;
