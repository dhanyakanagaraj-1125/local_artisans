
import express from "express";

import {
    getUsers,
    addUser,
    getUser,
    updateUser,
    deleteUser
} from "../controller/userController.js";

const router = express.Router();

// get all users
router.get("/", getUsers);

// add user
router.post("/", addUser);

// get one user
router.get("/:id", getUser);

// update user
router.put("/:id", updateUser);

// delete user
router.delete("/:id", deleteUser);

export default router;
