
import mongoose from "mongoose";

import Message from "../model/Message.js";
import Notification from "../model/Notification.js";
import User from "../model/User.js";
import logger from "../utils/logger.js";

const registerChatSocket = (io) => {
    io.on("connection", (socket) => {

        // Authentication middleware must set socket.user
        if (!socket.user || !socket.user.id) {
            socket.disconnect(true);
            return;
        }

        const userId = socket.user.id;

        // Join authenticated user's private room
        socket.join(userId);

        console.log(`Chat user connected: ${userId}`);
        console.log(`Socket ID: ${socket.id}`);

        logger.info("User connected to chat", {
            action: "CHAT_CONNECTED",
            userId,
            socketId: socket.id
        });

        // Send private message
        socket.on("sendMessage", async (data, callback) => {
            try {
                const { recipientId, message } = data || {};

                // Validate recipient ID
                if (!mongoose.Types.ObjectId.isValid(recipientId)) {
                    return callback?.({
                        success: false,
                        message: "Invalid recipient ID"
                    });
                }

                // Validate message
                if (
                    typeof message !== "string" ||
                    !message.trim() ||
                    message.trim().length > 1000
                ) {
                    return callback?.({
                        success: false,
                        message: "Message must contain 1 to 1000 characters"
                    });
                }

                // Check recipient
                const recipient = await User.findById(recipientId);

                if (!recipient) {
                    return callback?.({
                        success: false,
                        message: "Recipient not found"
                    });
                }

                // Save message
                const newMessage = await Message.create({
                    sender: userId,
                    recipient: recipientId,
                    message: message.trim()
                });

                const messageData = {
                    _id: newMessage._id,
                    sender: {
                        id: userId,
                        name: socket.user.name
                    },
                    recipient: {
                        id: recipientId,
                        name: recipient.name
                    },
                    message: newMessage.message,
                    createdAt: newMessage.createdAt
                };

                // Notify recipient
                io.to(recipientId).emit(
                    "messageReceived",
                    messageData
                );

                // Notify sender's other devices
                io.to(userId).emit(
                    "messageReceived",
                    messageData
                );

                // Create notification
                const notification = await Notification.create({
                    recipient: recipientId,
                    sender: userId,
                    type: "message",
                    message: `New message from ${socket.user.name || "a user"}`
                });

                // Send live notification
                io.to(recipientId).emit(
                    "notificationReceived",
                    notification
                );

                logger.info("Private message sent", {
                    action: "MESSAGE_SENT",
                    messageId: newMessage._id,
                    senderId: userId,
                    recipientId
                });

                return callback?.({
                    success: true,
                    message: "Message sent successfully",
                    data: messageData
                });

            } catch (error) {
                logger.error("Chat message error", {
                    error: error.message,
                    userId
                });

                return callback?.({
                    success: false,
                    message: "Unable to send message"
                });
            }
        });

        // Disconnect
        socket.on("disconnect", () => {
            logger.info("User disconnected from chat", {
                action: "CHAT_DISCONNECTED",
                userId,
                socketId: socket.id
            });

            console.log(`Chat user disconnected: ${userId}`);
        });
    });
};

export default registerChatSocket;
