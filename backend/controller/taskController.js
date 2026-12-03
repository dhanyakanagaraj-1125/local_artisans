
import Task from "../model/Task.js";
import cloudinary from "../config/cloudinary.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

// GET all tasks
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find();

        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// POST - Add task with attachment
export const addTask = async (req, res) => {
    try {
        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            status: req.body.status || "pending",
            dueDate: req.body.dueDate,
            user: req.body.user,
            imageUrl: imageUrl,
            imagePublicId: imagePublicId
        });

        res.status(201).json({
            message: "Task created successfully",
            task: task
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET one task
export const getTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// PUT - Update task
export const updateTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        task.title = req.body.title ?? task.title;
        task.description = req.body.description ?? task.description;
        task.status = req.body.status ?? task.status;
        task.dueDate = req.body.dueDate ?? task.dueDate;
        task.user = req.body.user ?? task.user;

        // Replace old attachment
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            if (task.imagePublicId) {
                await cloudinary.uploader.destroy(task.imagePublicId);
            }

            task.imageUrl = result.secure_url;
            task.imagePublicId = result.public_id;
        }

        await task.save();

        res.status(200).json({
            message: "Task updated successfully",
            task: task
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// DELETE task and attachment
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        if (task.imagePublicId) {
            await cloudinary.uploader.destroy(task.imagePublicId);
        }

        await task.deleteOne();

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
