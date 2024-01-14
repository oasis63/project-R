// src/routes/index.ts
import express from "express";
import userRoutes from "./userRoutes";
import productRoutes from "./productRoutes";
import authRoutes from "./authRoutes";

const router = express.Router();

router.use("/users", userRoutes);
router.use("/products", productRoutes);
router.use("/auth", authRoutes);

export default router;
