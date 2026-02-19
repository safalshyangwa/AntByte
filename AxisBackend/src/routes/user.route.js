import express from "express";
import upload from '../middleware/storage.js'

import { getAllUsers, createUser, updateUser, deleteUser } from "../controllers/user.controller.js";

const router = express.Router();

router.get("/", getAllUsers);

router.post("/", upload.single('image'), createUser);

router.put("/:id", upload.single('image'), updateUser);
   

router.delete("/:id", deleteUser);
   

export default router; 