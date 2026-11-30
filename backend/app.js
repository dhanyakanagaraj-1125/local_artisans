import express from "express";
import helmet from "helmet";

import userRouter from "./route/userRouter.js";
import taskRouter from "./route/taskRouter.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

// Security headers
app.use(helmet());

// Read JSON data
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Local Artisans Marketplace API is Running"
    });
});

// User API routes
app.use("/api/users", userRouter);

// Task API routes
app.use("/api/tasks", taskRouter);

// Global error handling middleware
app.use(errorHandler);

export default app;