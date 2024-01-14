// src/index.ts
import express from "express";
import bodyParser from "body-parser";
import { requestLogger, withAuth } from "./middleware";
import apiRoutes from "./routes";

const cors = require("cors");

const app = express();
const PORT = process.env.PORT ?? 8001;

// Enable CORS for all routes
app.use(cors());

// Middleware to log incoming requests
app.use(requestLogger);

// Middleware for authentication
// we can keep it at individual api level
// app.use(withAuth);

// Parse JSON bodies for POST requests
app.use(bodyParser.json());

// Routes
app.use("/api", apiRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
