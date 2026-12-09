
import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";
import Task from "../model/Task.js";

export const summarizeTask = async (req, res) => {
    try {
        const { id } = req.params;

        // Find task
        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        // Admin can summarize any task
        // Member can summarize only their own task
        if (
            req.user.role !== "admin" &&
            task.user.toString() !== req.user.id
        ) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to summarize this task"
            });
        }

        const taskDetails = `
            Title: ${task.title}
            Description: ${task.description}
            Status: ${task.status}
            Due Date: ${task.dueDate || "Not specified"}
        `;

        // Generate summary using Gemini
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `
                Summarize this task in simple English.

                Include:
                1. Main objective
                2. Important details
                3. Current status
                4. Required action

                Task Details:
                ${taskDetails}
            `
        });

        const summary = sanitizeOutput(response.text || "");

        return res.status(200).json({
            success: true,
            summary
        });

    } catch (error) {
        console.error("Task summarization error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to summarize task"
        });
    }
};
