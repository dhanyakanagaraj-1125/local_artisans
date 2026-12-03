
import express from "express";

import {
    getTasks,
    addTask,
    getTask,
    updateTask,
    deleteTask
} from "../controller/taskController.js";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// GET all tasks
router.get("/", getTasks);

// POST - Add task with image attachment
router.post(
    "/",
    upload.single("file"),
    validateSchema,
    addTask
);

// GET one task
router.get("/:id", getTask);

// PUT - Update task with image attachment
router.put(
    "/:id",
    upload.single("file"),
    validateSchema,
    updateTask
);

// DELETE task
router.delete("/:id", deleteTask);

export default router;
