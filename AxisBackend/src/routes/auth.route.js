import express from "express";
import {
  Signup,
  Login,
  refreshToken,
  Logout,
} from "../controllers/auth.controller.js";
import upload from "../middleware/storage.js";

const router = express.Router();

router.post("/signup", upload.single("image"), Signup);
router.post("/login", Login);
router.post("/refresh-Token", refreshToken);
router.post("/logout", Logout);

export default router;
