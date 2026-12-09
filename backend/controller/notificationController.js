
import mongoose from "mongoose";
import Notification from "../model/Notification.js";
import logger from "../utils/logger.js";

// GET all notifications for logged-in user
export const getNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({
            recipient: req.user.id
        })
            .populate("sender", "name role")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: notifications.length,
            notifications
        });

    } catch (error) {
        logger.error("Get notifications error", {
            error: error.message,
            userId: req.user.id
        });

        return res.status(500).json({
            success: false,
            message: "Unable to fetch notifications"
        });
    }
};

// MARK one notification as read
export const markNotificationRead = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid notification ID"
            });
        }

        const notification = await Notification.findOneAndUpdate(
            {
                _id: id,
                recipient: req.user.id
            },
            {
                isRead: true
            },
            {
                new: true
            }
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Notification marked as read",
            notification
        });

    } catch (error) {
        logger.error("Mark notification read error", {
            error: error.message,
            userId: req.user.id
        });

        return res.status(500).json({
            success: false,
            message: "Unable to update notification"
        });
    }
};

// MARK all notifications as read
export const markAllNotificationsRead = async (req, res) => {
    try {
        await Notification.updateMany(
            {
                recipient: req.user.id,
                isRead: false
            },
            {
                isRead: true
            }
        );

        return res.status(200).json({
            success: true,
            message: "All notifications marked as read"
        });

    } catch (error) {
        logger.error("Mark all notifications read error", {
            error: error.message,
            userId: req.user.id
        });

        return res.status(500).json({
            success: false,
            message: "Unable to update notifications"
        });
    }
};
