// src/routes/productRoutes.ts
import express from "express";
import { withAuth } from "../middleware";
import { ProductController } from "../controllers";

const router = express.Router();

// Public route
router.get("/", ProductController.getAllProducts);
router.post("/", ProductController.createProduct);

// Protected route (requires authentication)
// router.post("/", withAuth, ProductController.createProduct);

export default router;
