
import express from "express";
import {createUser,getUsers,getUserById,deleteUser,} from "../controllers/userController.js";

const router = express.Router();

router.get("/", getUsers);
router.post("/create", createUser);
router.get("/user/:id", getUserById);
router.delete("/:id", deleteUser);

export default router;
