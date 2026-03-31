// ========================================
// Agent 2: Product API Routes
// ========================================

const express = require("express");
const router = express.Router();
const store = require("../models/store");

// GET /api/products - Get all products (with optional filters)
router.get("/", (req, res) => {
  const { category, search } = req.query;

  if (search) {
    return res.json({ success: true, data: store.searchProducts(search) });
  }
  if (category) {
    return res.json({ success: true, data: store.getProductsByCategory(category) });
  }
  res.json({ success: true, data: store.getAllProducts() });
});

// GET /api/products/categories - Get all categories
router.get("/categories", (req, res) => {
  res.json({ success: true, data: store.getCategories() });
});

// GET /api/products/:id - Get a single product
router.get("/:id", (req, res) => {
  const product = store.getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, error: "Product not found" });
  }
  res.json({ success: true, data: product });
});

module.exports = router;
