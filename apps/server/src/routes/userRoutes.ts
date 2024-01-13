import express from "express";
import { UserController } from "../controllers";

const router = express.Router();

// router.get("/users", UserController.getAllUsers);
// router.post("/users", UserController.createUser);

router.get("/", UserController.getAllUsers);
router.post("/", UserController.createUser);

export default router;
