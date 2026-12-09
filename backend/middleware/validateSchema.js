
const validateSchema = (req, res, next) => {
    const { title, description, status, dueDate } = req.body;

    // Required field validation
    if (!title || !description) {
        return res.status(400).json({
            success: false,
            message: "Title and description are required"
        });
    }

    // Title validation
    if (typeof title !== "string" || title.trim().length < 3) {
        return res.status(400).json({
            success: false,
            message: "Title must contain at least 3 characters"
        });
    }

    // Description validation
    if (typeof description !== "string" || description.trim().length < 5) {
        return res.status(400).json({
            success: false,
            message: "Description must contain at least 5 characters"
        });
    }

    // Status validation
    const allowedStatuses = ["pending", "in-progress", "completed"];

    if (status && !allowedStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task status"
        });
    }

    // Due date validation
    if (dueDate && isNaN(Date.parse(dueDate))) {
        return res.status(400).json({
            success: false,
            message: "Invalid due date"
        });
    }

    req.body.title = title.trim();
    req.body.description = description.trim();

    next();
};

export default validateSchema;
