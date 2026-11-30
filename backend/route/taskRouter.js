
import express from "express";

import {
    getTasks,
    addTask,
    getTask,
    updateTask,
    deleteTask
} from "../controller/taskController.js";

const router = express.Router();

// get all tasks
router.get("/", getTasks);

// add task
router.post("/", addTask);

// get one task
router.get("/:id", getTask);

// update task
router.put("/:id", updateTask);

// delete task
router.delete("/:id", deleteTask);

export default router;
