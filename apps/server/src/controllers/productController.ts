import { Request, Response } from "express";

class ProductController {
  static getAllProducts(req: Request, res: Response) {
    // Your logic to fetch all products
    const products = [
      { id: 1, name: "Product A" },
      { id: 2, name: "Product B" },
    ];
    res.json(products);
  }

  static createProduct(req: Request, res: Response) {
    // Your logic to create a new product
    const { name } = req.body;

    // Validate input
    if (!name) {
      return res.status(400).json({ error: "Product name is required" });
    }

    // Save product to the database (for simplicity, just echo back the product for now)
    const newProduct = { id: 3, name }; // In a real app, you'd use a database
    res.status(201).json(newProduct);
  }
}

export default ProductController;
