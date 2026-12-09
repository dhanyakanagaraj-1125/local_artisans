
import request from "supertest";
import app from "../app.js";
import User from "../model/User.js";
import Task from "../model/Task.js";
import bcrypt from "bcryptjs";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

describe("Task API Tests", () => {
    let adminAgent;
    let customerAgent;
    let adminId;
    let taskId;

    beforeAll(async () => {
        await connectTestDB();
    });

    beforeEach(async () => {
        await clearTestDB();

        // Create admin
        const hashedAdminPassword = await bcrypt.hash("Admin@123", 10);

        const admin = await User.create({
            name: "Admin User",
            email: "admin@test.com",
            password: hashedAdminPassword,
            role: "admin"
        });

        // Create customer
        const hashedCustomerPassword = await bcrypt.hash("Customer@123", 10);

        await User.create({
            name: "Customer User",
            email: "customer@test.com",
            password: hashedCustomerPassword,
            role: "customer"
        });

        adminId = admin._id;

        // Create login agents
        adminAgent = request.agent(app);
        customerAgent = request.agent(app);

        // Admin login
        const adminLogin = await adminAgent
            .post("/api/users/login")
            .send({
                email: "admin@test.com",
                password: "Admin@123"
            });

        expect(adminLogin.statusCode).toBe(200);

        // Customer login
        const customerLogin = await customerAgent
            .post("/api/users/login")
            .send({
                email: "customer@test.com",
                password: "Customer@123"
            });

        expect(customerLogin.statusCode).toBe(200);
        
        // Create sample task
        const task = await Task.create({
            title: "Test Task",
            description: "Task description",
            status: "pending",
            user: adminId
        });

        taskId = task._id.toString();
    });

    afterAll(async () => {
        await closeTestDB();
    });

    // GET ALL TASKS

    test("GET /api/tasks - should reject unauthenticated users", async () => {
        const response = await request(app)
            .get("/api/tasks");

        expect(response.statusCode).toBe(401);
    });

    test("GET /api/tasks - should allow customer to view tasks", async () => {
        const response = await customerAgent
            .get("/api/tasks");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    test("GET /api/tasks - should allow admin to view all tasks", async () => {
        const response = await adminAgent
            .get("/api/tasks");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
    });

    // GET SINGLE TASK

    test("GET /api/tasks/:id - should return a task", async () => {
        const response = await adminAgent
            .get(`/api/tasks/${taskId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.title).toBe("Test Task");
    });

    test("GET /api/tasks/:id - should reject invalid task ID", async () => {
        const response = await adminAgent
            .get("/api/tasks/invalid-id");

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid task ID");
    });

    // CREATE TASK

    test("POST /api/tasks - should allow admin to create a task", async () => {
        const response = await adminAgent
            .post("/api/tasks")
            .send({
                title: "New Task",
                description: "New task description",
                status: "pending"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.task.title).toBe("New Task");
    });

    test("POST /api/tasks - should reject customer", async () => {
        const response = await customerAgent
            .post("/api/tasks")
            .send({
                title: "Customer Task",
                description: "Task description"
            });

        expect(response.statusCode).toBe(403);
        expect(response.body.message).toBe("Access denied. Admin only.");
    });

    test("POST /api/tasks - should reject missing title and description", async () => {
        const response = await adminAgent
            .post("/api/tasks")
            .send({
                title: "",
                description: ""
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Title and description are required");
    });

    test("POST /api/tasks - should reject short title", async () => {
        const response = await adminAgent
            .post("/api/tasks")
            .send({
                title: "AB",
                description: "Valid task description"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Title must contain at least 3 characters");
    });

    test("POST /api/tasks - should reject short description", async () => {
        const response = await adminAgent
            .post("/api/tasks")
            .send({
                title: "Valid title",
                description: "ABC"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Description must contain at least 5 characters");
    });

    // UPDATE TASK

    test("PUT /api/tasks/:id - should allow admin to update a task", async () => {
        const response = await adminAgent
            .put(`/api/tasks/${taskId}`)
            .send({
                title: "Updated Task",
                description: "Updated description",
                status: "completed"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.task.title).toBe("Updated Task");
        expect(response.body.task.status).toBe("completed");
    });

    test("PUT /api/tasks/:id - should reject customer", async () => {
        const response = await customerAgent
            .put(`/api/tasks/${taskId}`)
            .send({
                title: "Customer Update",
                description: "Customer update description"
            });

        expect(response.statusCode).toBe(403);
    });

    test("PUT /api/tasks/:id - should reject invalid task ID", async () => {
        const response = await adminAgent
            .put("/api/tasks/invalid-id")
            .send({
                title: "Updated Task",
                description: "Updated description"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid task ID");
    });

    // DELETE TASK

    test("DELETE /api/tasks/:id - should allow admin to delete a task", async () => {
        const response = await adminAgent
            .delete(`/api/tasks/${taskId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);

        const deletedTask = await Task.findById(taskId);

        expect(deletedTask).toBeNull();
    });

    test("DELETE /api/tasks/:id - should reject customer", async () => {
        const response = await customerAgent
            .delete(`/api/tasks/${taskId}`);

        expect(response.statusCode).toBe(403);
    });

    // ACTIVITY

    test("GET /api/tasks/activity - should return activities", async () => {
        const response = await adminAgent
            .get("/api/tasks/activity");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.activities)).toBe(true);
    });
});
