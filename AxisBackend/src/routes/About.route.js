import express from "express";
const router = express.Router();

import { createAboutUs, getAboutUsById, updateAboutUs, deleteAboutUs } from "../controllers/About.controller.js";

router.post("/", createAboutUs);
router.get("/:id", getAboutUsById);
router.put("/:id", updateAboutUs);
router.delete("/:id", deleteAboutUs);

export default router;