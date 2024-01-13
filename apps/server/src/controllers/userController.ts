import { Request, Response } from "express";

class UserController {
  static getAllUsers(req: Request, res: Response) {
    // Your logic to fetch all users
    const users = [
      { id: 1, name: "John" },
      { id: 2, name: "Jane" },
    ];
    res.json(users);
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
