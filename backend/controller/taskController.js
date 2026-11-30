
import Task from "../model/Task.js";

// get all tasks
export const getTasks = async (req, res) => {
    const tasks = await Task.find()
    res.json(tasks);
}

// add task
export const addTask = async (req, res) => {
    const task = await Task.create(req.body);
    res.status(201).json(task);
}

// get one task
export const getTask = async (req, res) => {
    const task = await Task.findById(req.params.id)

    if (!task) {
        return res.status(404).json({
            "message": "Task Not Found"
        })
    }

    res.status(200).json(task);
}

// update task
export const updateTask = async (req, res) => {
    const task = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    )

    if (!task) {
        return res.status(404).json({
            "message": "Task Not Found"
        })
    }

    res.status(200).json(task);
}

// delete task
export const deleteTask = async (req, res) => {
    const task = await Task.findByIdAndDelete(req.params.id)

    if (!task) {
        return res.status(404).json({
            "message": "Task Not Found"
        })
    }

    res.status(200).json({
        "message": "Deleted Successfully"
    })
}
