
import express from "express";

import {
    getTasks,
    addTask,
    getTask,
    updateTask,
    deleteTask,
    getActivities
} from "../controller/taskController.js";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";
import { summarizeTask } from "../controller/aiController.js";

const router = express.Router();

// Check login
router.use(authMiddleware);

// Admin-only middleware
const adminOnly = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Access denied. Admin only."
        });
    }

    next();
};

// Read operations - Admin and Customer
router.get("/activity", getActivities);
router.get("/", getTasks);
router.get("/:id", getTask);

// Create - Admin only
router.post(
    "/",
    adminOnly,
    upload.single("file"),
    validateSchema,
    addTask
);

// Update - Admin only
router.put(
    "/:id",
    adminOnly,
    upload.single("file"),
    validateSchema,
    updateTask
);

// Delete - Admin only
router.delete(
    "/:id",
    adminOnly,
    deleteTask
);

// Keep existing AI route
router.post(
    "/:id/summarize",
    aiRateLimiter,
    summarizeTask
);

export default router;
