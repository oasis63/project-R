// pages/api/middleware.ts
// import { parse } from "cookie";
import { Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY || "jwt-secret-key";

export function generateJWT(userTokenData: any): string {
  return jwt.sign({ ...userTokenData }, JWT_SECRET_KEY, { expiresIn: "1h" });
}

export function setTokenCookie(res: Response, token: string): void {
  res.setHeader(
    "Set-Cookie",
    `token=${token}; HttpOnly; Secure; SameSite=None; Path=/`
  );
}

export function clearTokenCookie(res: Response): void {
  res.setHeader(
    "Set-Cookie",
    `token=; HttpOnly; Secure; SameSite=None; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT`
  );
}
