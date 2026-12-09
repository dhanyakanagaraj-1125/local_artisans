
import cors from "cors";
import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorHandler.js";

import userRouter from "./route/userRouter.js";
import taskRouter from "./route/taskRouter.js";
import productRouter from "./route/productRouter.js";
import aiRouter from "./route/aiRouter.js";
import notificationRouter from "./route/notificationRouter.js";
import messageRouter from "./route/messageRouter.js";

const app = express();

// Allow React frontend to access backend
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// Read JSON data
app.use(express.json());

// Read cookies
app.use(cookieParser());

// Security headers
app.use(helmet());

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Local Artisans Marketplace API is Running"
    });
});

// User routes
app.use("/api/users", userRouter);

// Task routes
app.use("/api/tasks", taskRouter);

// Product routes
app.use("/api/products", productRouter);

// AI routes
app.use("/api/ai", aiRouter);

// Notification routes
app.use("/api/notifications", notificationRouter);

app.use("/api/messages", messageRouter);

// Global error handling
app.use(errorHandler);

export default app;
