import express from "express";
import { submitContributor } from "../controllers/contributorController.js";

const router = express.Router();

router.post("/submit", submitContributor);

export default router;
