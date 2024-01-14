import { Request, Response } from "express";
import { getAllMockUsers } from "../mock/sharedMockUsers";

// mock shared data
const sharedMockUsers = getAllMockUsers();

async function mockUsers() {
  return new Promise((resolve) => resolve(sharedMockUsers));
}

class UserController {
  static async getAllUsers(req: Request, res: Response) {
    try {
      const users = await mockUsers();
      return res.status(200).json({ success: true, data: users });
    } catch (error) {
      res.statusCode = 500;
      console.error("Error:", error);
      res.json({ error: "Internal Server Error" });
    }
  }

  static createUser(req: Request, res: Response) {
    // Your logic to create a new user
    const { name } = req.body;

    // Validate input
    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }

    // Save user to the database (for simplicity, just echo back the user for now)
    const newUser = { id: 3, name }; // In a real app, you'd use a database
    res.status(201).json(newUser);
  }
}

export default UserController;
