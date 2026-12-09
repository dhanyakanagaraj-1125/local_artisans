import express from "express";

import {
    registerUser,
    loginUser,
    logoutUser,
    getProfile,
    getChatUsers,
    createAdmin
} from "../controller/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.post("/create-admin", createAdmin);

router.get("/profile", authMiddleware, getProfile);
router.get("/chat-users", authMiddleware, getChatUsers);

export default router;