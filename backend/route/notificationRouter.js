
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
    getNotifications,
    markNotificationRead,
    markAllNotificationsRead
} from "../controller/notificationController.js";

const router = express.Router();

// All notification routes require login
router.use(authMiddleware);

// Get logged-in user's notifications
router.get("/", getNotifications);

// Mark all notifications as read
router.patch("/read-all", markAllNotificationsRead);

// Mark one notification as read
router.patch("/:id/read", markNotificationRead);

export default router;
