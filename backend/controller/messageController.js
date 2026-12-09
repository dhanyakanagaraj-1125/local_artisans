
import mongoose from "mongoose";
import Message from "../model/Message.js";
import logger from "../utils/logger.js";

// Get conversation between logged-in user and another user
export const getMessages = async (req, res) => {
    try {
        const { userId } = req.params;
        const currentUserId = req.user.id;

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const messages = await Message.find({
            $or: [
                {
                    sender: currentUserId,
                    recipient: userId
                },
                {
                    sender: userId,
                    recipient: currentUserId
                }
            ]
        })
            .populate("sender", "name role")
            .populate("recipient", "name role")
            .sort({ createdAt: 1 });

        // Mark messages received by current user as read
        await Message.updateMany(
            {
                sender: userId,
                recipient: currentUserId,
                isRead: false
            },
            {
                isRead: true
            }
        );

        return res.status(200).json({
            success: true,
            count: messages.length,
            messages
        });

    } catch (error) {
        logger.error("Get chat messages error", {
            error: error.message,
            userId: req.user.id
        });

        return res.status(500).json({
            success: false,
            message: "Unable to fetch chat messages"
        });
    }
};
