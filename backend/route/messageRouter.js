
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
    getMessages
} from "../controller/messageController.js";

const router = express.Router();

router.use(authMiddleware);

// Get chat history with another user
router.get("/:userId", getMessages);

export default router;
