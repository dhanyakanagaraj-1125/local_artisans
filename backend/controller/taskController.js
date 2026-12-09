
import mongoose from "mongoose";
import Task from "../model/Task.js";
import cloudinary from "../config/cloudinary.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import logger from "../utils/logger.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Admin can access all tasks
const getTaskFilter = (req) => {
    if (req.user.role === "admin") {
        return {};
    }

    return { user: req.user.id };
};

// Write audit log and emit live activity
const emitTaskActivity = (req, eventName, action, task) => {
    const activity = {
        action,
        taskId: task._id.toString(),
        taskTitle: task.title,
        user: {
            id: req.user.id,
            name: req.user.name || "User",
            role: req.user.role
        },
        createdAt: new Date()
    };

    logger.info(action, activity);

    const io = req.app.get("io");

    if (io) {
        io.emit(eventName, activity);
    }
};

// GET all tasks
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find(getTaskFilter(req))
            .populate("user", "name email")
            .sort({ _id: -1 });

        return res.status(200).json(tasks);
    } catch (err) {
        logger.error("Get tasks error", {
            error: err.message,
            userId: req.user?.id
        });

        return res.status(500).json({
            message: "Unable to fetch tasks"
        });
    }
};

// POST - Add task
export const addTask = async (req, res) => {
    try {
        const { title, description, status, dueDate } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const task = await Task.create({
            title: title.trim(),
            description: description.trim(),
            status: status || "pending",
            dueDate: dueDate || undefined,
            user: req.user.id,
            imageUrl,
            imagePublicId
        });

        emitTaskActivity(req, "taskCreated", "TASK_CREATED", task);

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });
    } catch (err) {
        logger.error("Add task error", {
            error: err.message,
            userId: req.user?.id
        });

        return res.status(500).json({
            message: "Unable to create task"
        });
    }
};

// GET one task
export const getTask = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            ...getTaskFilter(req)
        }).populate("user", "name email");

        if (!task) {
            return res.status(404).json({
                message: "Task not found or access denied"
            });
        }

        return res.status(200).json(task);
    } catch (err) {
        logger.error("Get task error", {
            error: err.message,
            userId: req.user?.id
        });

        return res.status(500).json({
            message: "Unable to fetch task"
        });
    }
};

// PUT - Update task
export const updateTask = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            ...getTaskFilter(req)
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found or access denied"
            });
        }

        const { title, description, status, dueDate } = req.body;

        if (title !== undefined) {
            if (!title.trim()) {
                return res.status(400).json({
                    message: "Title cannot be empty"
                });
            }
            task.title = title.trim();
        }

        if (description !== undefined) {
            if (!description.trim()) {
                return res.status(400).json({
                    message: "Description cannot be empty"
                });
            }
            task.description = description.trim();
        }

        if (status !== undefined) {
            task.status = status;
        }

        if (dueDate !== undefined) {
            task.dueDate = dueDate || undefined;
        }

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            const oldPublicId = task.imagePublicId;

            task.imageUrl = result.secure_url;
            task.imagePublicId = result.public_id;

            await task.save();

            if (oldPublicId) {
                try {
                    await cloudinary.uploader.destroy(oldPublicId);
                } catch (error) {
                    logger.error("Old image deletion error", {
                        error: error.message
                    });
                }
            }
        } else {
            await task.save();
        }

        emitTaskActivity(req, "taskUpdated", "TASK_UPDATED", task);

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });
    } catch (err) {
        logger.error("Update task error", {
            error: err.message,
            taskId: req.params.id,
            userId: req.user?.id
        });

        return res.status(500).json({
            message: "Unable to update task"
        });
    }
};

// DELETE task
export const deleteTask = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            ...getTaskFilter(req)
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found or access denied"
            });
        }

        if (task.imagePublicId) {
            try {
                await cloudinary.uploader.destroy(task.imagePublicId);
            } catch (error) {
                logger.error("Cloudinary deletion error", {
                    error: error.message
                });
            }
        }

        await task.deleteOne();

        emitTaskActivity(req, "taskDeleted", "TASK_DELETED", task);

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (err) {
        logger.error("Delete task error", {
            error: err.message,
            taskId: req.params.id,
            userId: req.user?.id
        });

        return res.status(500).json({
            message: "Unable to delete task"
        });
    }
};

// GET saved activities from activity.log
export const getActivities = (req, res) => {
    try {
        const logFile = path.join(__dirname, "../logs/activity.log");

        if (!fs.existsSync(logFile)) {
            return res.status(200).json({
                success: true,
                activities: []
            });
        }

        const logs = fs.readFileSync(logFile, "utf-8")
            .split("\n")
            .filter(Boolean);

        const activities = logs
            .map((line, index) => {
                try {
                    const log = JSON.parse(line);

                    if (![
                        "TASK_CREATED",
                        "TASK_UPDATED",
                        "TASK_DELETED"
                    ].includes(log.action)) {
                        return null;
                    }

                    // Non-admin users see only their own activities
                    if (
                        req.user.role !== "admin" &&
                        String(log.user?.id) !== String(req.user.id)
                    ) {
                        return null;
                    }

                    return {
                        id: `${log.taskId}-${index}`,
                        action: log.action,
                        eventName: {
                            TASK_CREATED: "Task Created",
                            TASK_UPDATED: "Task Updated",
                            TASK_DELETED: "Task Deleted"
                        }[log.action],
                        taskId: log.taskId,
                        taskTitle: log.taskTitle,
                        user: log.user,
                        createdAt: log.createdAt || log.timestamp
                    };
                } catch {
                    return null;
                }
            })
            .filter(Boolean)
            .reverse();

        return res.status(200).json({
            success: true,
            activities
        });
    } catch (error) {
        logger.error("Fetch activities error", {
            error: error.message
        });

        return res.status(500).json({
            success: false,
            message: "Unable to fetch activities"
        });
    }
};
