import express from "express";
const router = express.Router();

import { createHeroSection, updateHeroSection, deleteHeroSection ,getHeroSectionById} from "../controllers/HeroSection.controller.js";

router.post("/", createHeroSection);
router.get("/:id", getHeroSectionById);
router.put("/:id", updateHeroSection);
router.delete("/:id", deleteHeroSection);

export default router;