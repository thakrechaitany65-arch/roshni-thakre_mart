// ========================================
// Agent 2: Order API Routes
// ========================================

const express = require("express");
const router = express.Router();
const store = require("../models/store");

const DEFAULT_USER = "guest";

// POST /api/orders - Place a new order
router.post("/", (req, res) => {
  const { deliveryInfo } = req.body;
  const result = store.createOrder(DEFAULT_USER, deliveryInfo || {});
  if (result.error) {
    return res.status(400).json({ success: false, error: result.error });
  }
  res.status(201).json({ success: true, data: result });
});

// GET /api/orders - Get all orders for user
router.get("/", (req, res) => {
  const orders = store.getOrders(DEFAULT_USER);
  res.json({ success: true, data: orders });
});

// GET /api/orders/:id - Get a specific order
router.get("/:id", (req, res) => {
  const order = store.getOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, error: "Order not found" });
  }
  res.json({ success: true, data: order });
});

module.exports = router;
