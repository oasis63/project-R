// src/middleware/withAuth.ts
import { Request, Response, NextFunction } from "express";

function withAuth(req: Request, res: Response, next: NextFunction) {
  const authToken = req.headers["authorization"];

  if (!authToken) {
    return res
      .status(401)
      .json({ error: "Unauthorized - Missing Authorization Header" });
  }

  // For simplicity, assuming the token is in the format "Bearer <token>"
  const [, token] = authToken.split(" ");

  if (!token) {
    return res.status(401).json({ error: "Unauthorized - Invalid Token" });
  }

  // Your logic to verify the token (e.g., check against a database or external service)
  // For simplicity, we're not doing any verification in this example

  next();
}

export default withAuth;
