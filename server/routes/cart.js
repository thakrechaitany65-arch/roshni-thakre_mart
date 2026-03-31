// ========================================
// Agent 2: Cart API Routes
// ========================================

const express = require("express");
const router = express.Router();
const store = require("../models/store");

// Default user ID (since we don't have auth)
const DEFAULT_USER = "guest";

// GET /api/cart - Get current cart
router.get("/", (req, res) => {
  const cart = store.getCart(DEFAULT_USER);
  res.json({ success: true, data: cart });
});

// POST /api/cart/add - Add item to cart
router.post("/add", (req, res) => {
  const { productId, quantity } = req.body;
  if (!productId) {
    return res.status(400).json({ success: false, error: "productId is required" });
  }
  const result = store.addToCart(DEFAULT_USER, productId, quantity || 1);
  if (result.error) {
    return res.status(400).json({ success: false, error: result.error });
  }
  res.json({ success: true, data: result });
});

// PUT /api/cart/update - Update item quantity
router.put("/update", (req, res) => {
  const { productId, quantity } = req.body;
  if (!productId || quantity === undefined) {
    return res.status(400).json({ success: false, error: "productId and quantity are required" });
  }
  const result = store.updateCartItem(DEFAULT_USER, productId, quantity);
  if (result.error) {
    return res.status(400).json({ success: false, error: result.error });
  }
  res.json({ success: true, data: result });
});

// DELETE /api/cart/remove/:productId - Remove item from cart
router.delete("/remove/:productId", (req, res) => {
  const result = store.removeFromCart(DEFAULT_USER, req.params.productId);
  if (result.error) {
    return res.status(400).json({ success: false, error: result.error });
  }
  res.json({ success: true, data: result });
});

// DELETE /api/cart/clear - Clear entire cart
router.delete("/clear", (req, res) => {
  const result = store.clearCart(DEFAULT_USER);
  res.json({ success: true, data: result });
});

module.exports = router;
