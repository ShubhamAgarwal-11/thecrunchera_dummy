const express = require("express");
const router = express.Router();
const storage = require("../storage/storage");

// Get all products
router.get("/products", (req, res) => {
  try {
    const products = storage.getAllProducts();
    res.json(products);
  } catch {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// Get product by ID
router.get("/products/:id", (req, res) => {
  const product = storage.getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(product);
});

// Get products by category
router.get("/products/category/:category", (req, res) => {
  const products = storage.getProductsByCategory(req.params.category);
  res.json(products);
});

// Newsletter
router.post("/newsletter", (req, res) => {
  if (!req.body.email) {
    return res.status(400).json({ error: "Email required" });
  }
  const result = storage.createNewsletter(req.body);
  res.status(201).json(result);
});

// Contact
router.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields required" });
  }
  const result = storage.createContact(req.body);
  res.status(201).json(result);
});

module.exports = router;
