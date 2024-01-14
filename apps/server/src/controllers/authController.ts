import { Request, Response, NextFunction } from "express";
// import passport from "passport";
// import { clearTokenCookie, generateJWT } from "../middleware";
import { getMockUserByEmail } from "../mock/sharedMockUsers";
import { verifyPassword } from "../utils/security/bcryptUtils";
import { clearTokenCookie, generateJWT, setTokenCookie } from "../middleware";
import { excludeProperties } from "../utils/helper";

class AuthController {
  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      if (req && req.method === "POST") {
        if (!req.body) {
          res.statusCode = 404;
          res.json({ error: "Error" });
          return;
        }
        const { email, password } = req.body;
        // check email and password in db .
        const userData = getMockUserByEmail(email);
        if (userData) {
          const savedHashedPassword = userData.password;

          const passwordMatch = await verifyPassword(
            password,
            savedHashedPassword
          );

          if (passwordMatch) {
            const tokenParamData = {
              email: email,
              admin: email.includes("admin") && password == "admin",
            };

            const token = generateJWT(tokenParamData);

            setTokenCookie(res, token);

            const resUserData = excludeProperties(userData, ["password"]);

            res.status(200);
            res.json({
              token: token,
              user: resUserData,
            });
          } else {
            res.status(401).json({ error: "Incorrect password" });
            return;
          }
        } else {
          res.status(404);
          res.json({ error: "User not found" });
          return;
        }
      } else {
        res.status(405).json({ error: "Method Not Allowed" });
        return;
      }
    } catch (error) {
      res.statusCode = 500;
      console.error("Error:", error);
      res.json({ error: "Internal Server Error" });
    }
  }

  static logout(req: Request, res: Response) {
    clearTokenCookie(res);
    res.status(200).json({ message: "Logout successful" });
    // req.logout();
    // res.json({ success: true, message: "Logout successful" });
  }

  //   static checkAuth(req: Request, res: Response) {
  //     res.json({ isAuthenticated: req.isAuthenticated(), user: req.user });
  //   }
}

export default AuthController;
