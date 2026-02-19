import express from "express";
const router = express.Router();

import { createSocial, getSocial, updateSocial, deleteSocial } from "../controllers/Social.controller.js";

router.post("/", createSocial);
router.get("/:id", getSocial);
router.put("/:id", updateSocial);
router.delete("/:id", deleteSocial);

export default router;