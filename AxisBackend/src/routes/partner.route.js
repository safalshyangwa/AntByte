import express from "express";
const router = express.Router();

import { createPartner, getPartners,getPartnerById,updatePartner,deletePartner } from "../controllers/Partner.controller.js";

router.post("/", createPartner);
router.get("/", getPartners);
router.get("/:id", getPartnerById);
router.put("/:id", updatePartner);
router.delete("/:id", deletePartner);

export default router;