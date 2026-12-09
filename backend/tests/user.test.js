
import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

beforeAll(async () => {
    await connectTestDB();
});

beforeEach(async () => {
    await clearTestDB();
});

afterAll(async () => {
    await closeTestDB();
});

describe("User Authentication API Testing", () => {

    // Test Case 1: Register User
    test("POST register user", async () => {
        const newUser = {
            name: "Test User",
            email: "test@gmail.com",
            password: "test123"
        };

        const response = await request(app)
            .post("/api/users/register")
            .send(newUser);

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Registration successful");
        expect(response.body.user.email).toBe("test@gmail.com");
    });

    // Test Case 2: Duplicate Email
    test("POST register with existing email", async () => {
        const newUser = {
            name: "Test User",
            email: "test@gmail.com",
            password: "test123"
        };

        await request(app)
            .post("/api/users/register")
            .send(newUser);

        const response = await request(app)
            .post("/api/users/register")
            .send(newUser);

        expect(response.statusCode).toBe(409);
        expect(response.body.message).toBe("Email already exists");
    });

    // Test Case 3: Login User
    test("POST login with valid credentials", async () => {
        const newUser = {
            name: "Test User",
            email: "test@gmail.com",
            password: "test123"
        };

        await request(app)
            .post("/api/users/register")
            .send(newUser);

        const response = await request(app)
            .post("/api/users/login")
            .send({
                email: "test@gmail.com",
                password: "test123"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Login successful");
        expect(response.body.user.role).toBe("customer");
        expect(response.headers["set-cookie"]).toBeDefined();
    });

    // Test Case 4: Invalid Login
    test("POST login with invalid password", async () => {
        const newUser = {
            name: "Test User",
            email: "test@gmail.com",
            password: "test123"
        };

        await request(app)
            .post("/api/users/register")
            .send(newUser);

        const response = await request(app)
            .post("/api/users/login")
            .send({
                email: "test@gmail.com",
                password: "wrong123"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.message).toBe("Invalid email or password");
    });

    // Test Case 5: Get Profile Without Login
    test("GET profile without authentication", async () => {
        const response = await request(app)
            .get("/api/users/profile");

        expect(response.statusCode).toBe(401);
    });

    // Test Case 6: Get Profile After Login
    test("GET profile with valid authentication", async () => {
        const newUser = {
            name: "Test User",
            email: "test@gmail.com",
            password: "test123"
        };

        const agent = request.agent(app);

        await agent
            .post("/api/users/register")
            .send(newUser);

        await agent
            .post("/api/users/login")
            .send({
                email: "test@gmail.com",
                password: "test123"
            });

        const response = await agent
            .get("/api/users/profile");

        expect(response.statusCode).toBe(200);
        expect(response.body.user.email).toBe("test@gmail.com");
    });

    // Test Case 7: Get Chat Users Without Login
    test("GET chat users without authentication", async () => {
        const response = await request(app)
            .get("/api/users/chat-users");

        expect(response.statusCode).toBe(401);
    });

    // Test Case 8: Get Chat Users After Login
    test("GET chat users with authentication", async () => {
        const agent = request.agent(app);

        await agent
            .post("/api/users/register")
            .send({
                name: "Test User",
                email: "test@gmail.com",
                password: "test123"
            });

        await agent
            .post("/api/users/login")
            .send({
                email: "test@gmail.com",
                password: "test123"
            });

        const response = await agent
            .get("/api/users/chat-users");

        expect(response.statusCode).toBe(200);
        expect(response.body.users).toBeDefined();
    });

    // Test Case 9: Logout User
    test("POST logout user", async () => {
        const agent = request.agent(app);

        await agent
            .post("/api/users/register")
            .send({
                name: "Test User",
                email: "test@gmail.com",
                password: "test123"
            });

        await agent
            .post("/api/users/login")
            .send({
                email: "test@gmail.com",
                password: "test123"
            });

        const response = await agent
            .post("/api/users/logout");

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Logout successful");
    });

});
