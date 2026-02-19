import { createPortfolio,getPortfolioById,updatePortfolio,deletePortfolio } from "../controllers/Portfolio.controller.js";
import express from "express";
const router=express.Router()
import {auth} from "../middleware/auth.js";
import  upload  from "../middleware/storage.js";  

router.post("/",auth,upload.single("image"),createPortfolio)
router.get("/:id",auth,getPortfolioById)
router.put("/:id",auth,upload.single("image"),updatePortfolio)
router.delete("/:id",auth,deletePortfolio)

export default router   