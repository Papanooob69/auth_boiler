import express from "express";
import { register, login } from "../controllers/authController.js";
import { verifyToken, getProtected, isAdmin } from "../middleware/is_auth.js";

const router = express.Router();

router.get("/", verifyToken, getProtected);
router.get("/admin", verifyToken,isAdmin, getProtected);
router.post("/register", register);
router.post("/login", login);

export default router;
