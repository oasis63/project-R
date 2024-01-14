import { Request, Response, NextFunction } from "express";
// import passport from "passport";
// import { clearTokenCookie, generateJWT } from "../middleware";
import {
  addMockUser,
  checkUserPresence,
  getAllMockUsers,
  getMockUserByEmail,
} from "../mock/sharedMockUsers";
import { hashPassword, verifyPassword } from "../utils/security/bcryptUtils";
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
  }

  static async register(req: Request, res: Response) {
    if (!req.body) {
      res.statusCode = 404;
      res.json({ error: "Error. No data in request body" });
      return;
    }

    try {
      if (req && req.method === "POST") {
        const reqbody = req.body;

        const {
          username,
          email,
          password,
          name,
          age,
          gender,
          matchingPreference,
        } = reqbody;

        //   faking api call
        const userData = checkUserPresence(email, username);
        if (userData) {
          res.status(400).json({
            error: userData.message,
          });
          return;
        }

        const hashedPassword = await hashPassword(password);

        const newUserData = {
          id: Date.now().toString(),
          username: username,
          name: name,
          email: email,
          password: hashedPassword,
          age: age,
          gender: gender,
          matchingPreference: matchingPreference,
        };

        //   faking backend db
        await addMockUser(newUserData);

        const sharedMockUsers = getAllMockUsers();

        res.status(200);
        res.json(sharedMockUsers);
      } else {
        res.status(405).json({ error: "Method Not Allowed" });
      }
    } catch (error) {
      res.statusCode = 500;
      console.error("Error:", error);
      res.json({ error: "Internal Server Error" });
    }
  }
}

export default AuthController;
