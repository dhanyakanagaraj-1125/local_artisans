
import express from "express";
import { summarizeTask } from "../controller/aiController.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/ask",
    authMiddleware,
    aiRateLimiter,
    summarizeTask
);

export default router;
