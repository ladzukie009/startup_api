import express from "express";
import * as auth from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/token.js";
const router = express.Router();

router.post("/signup", auth.signup);
router.post("/login", auth.login);
router.get("/profile", authMiddleware, auth.getProfile);

export default router;
