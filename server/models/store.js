// ========================================
// Agent 2: In-Memory Data Store
// ========================================

const seedProducts = require("../data/products");
const { v4: uuidv4 } = require("uuid");

// In-memory store
const store = {
  products: [...seedProducts],
  carts: {},     // userId -> { items: [{ productId, quantity }] }
  orders: [],    // [{ id, userId, items, total, status, createdAt }]
};

// ---- Product Operations ----
function getAllProducts() {
  return store.products;
}

function getProductById(id) {
  return store.products.find((p) => p.id === id) || null;
}

function getProductsByCategory(category) {
  return store.products.filter((p) => p.category === category);
}

function searchProducts(query) {
  const q = query.toLowerCase();
  return store.products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
}

function getCategories() {
  const categoryMap = {
    vegetables: { name: "Fresh Vegetables", icon: "🥬", color: "#4CAF50" },
    fruits: { name: "Fresh Fruits", icon: "🍎", color: "#FF5722" },
    dairy: { name: "Dairy & Eggs", icon: "🥛", color: "#2196F3" },
    bakery: { name: "Bakery", icon: "🥖", color: "#FF9800" },
    meat: { name: "Meat & Seafood", icon: "🥩", color: "#E91E63" },
    pantry: { name: "Pantry Staples", icon: "🥫", color: "#795548" },
    beverages: { name: "Beverages", icon: "🥤", color: "#00BCD4" },
    frozen: { name: "Frozen Foods", icon: "🧊", color: "#9C27B0" },
  };

  const cats = [...new Set(store.products.map((p) => p.category))];
  return cats.map((slug) => ({
    slug,
    ...(categoryMap[slug] || { name: slug, icon: "📦", color: "#607D8B" }),
    count: store.products.filter((p) => p.category === slug).length,
  }));
}

// ---- Cart Operations ----
function getCart(userId) {
  if (!store.carts[userId]) {
    store.carts[userId] = { items: [] };
  }
  const cart = store.carts[userId];
  const enriched = cart.items.map((item) => {
    const product = getProductById(item.productId);
    return {
      ...item,
      product,
      subtotal: product ? +(product.price * item.quantity).toFixed(2) : 0,
    };
  });
  const total = enriched.reduce((sum, i) => sum + i.subtotal, 0);
  const count = enriched.reduce((sum, i) => sum + i.quantity, 0);
  return { items: enriched, total: +total.toFixed(2), count };
}

function addToCart(userId, productId, quantity = 1) {
  if (!store.carts[userId]) {
    store.carts[userId] = { items: [] };
  }
  const product = getProductById(productId);
  if (!product) return { error: "Product not found" };

  const cart = store.carts[userId];
  const existing = cart.items.find((i) => i.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({ productId, quantity });
  }
  return getCart(userId);
}

function updateCartItem(userId, productId, quantity) {
  if (!store.carts[userId]) return { error: "Cart not found" };
  const cart = store.carts[userId];
  if (quantity <= 0) {
    cart.items = cart.items.filter((i) => i.productId !== productId);
  } else {
    const item = cart.items.find((i) => i.productId === productId);
    if (item) item.quantity = quantity;
  }
  return getCart(userId);
}

function removeFromCart(userId, productId) {
  if (!store.carts[userId]) return { error: "Cart not found" };
  store.carts[userId].items = store.carts[userId].items.filter(
    (i) => i.productId !== productId
  );
  return getCart(userId);
}

function clearCart(userId) {
  store.carts[userId] = { items: [] };
  return getCart(userId);
}

// ---- Order Operations ----
function createOrder(userId, deliveryInfo = {}) {
  const cart = getCart(userId);
  if (cart.items.length === 0) return { error: "Cart is empty" };

  const order = {
    id: uuidv4(),
    userId,
    items: cart.items.map((i) => ({
      productId: i.productId,
      name: i.product.name,
      price: i.product.price,
      quantity: i.quantity,
      subtotal: i.subtotal,
    })),
    total: cart.total,
    itemCount: cart.count,
    status: "confirmed",
    deliveryInfo,
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 45 * 60000).toISOString(),
  };

  store.orders.push(order);
  clearCart(userId);
  return order;
}

function getOrders(userId) {
  return store.orders.filter((o) => o.userId === userId);
}

function getOrderById(orderId) {
  return store.orders.find((o) => o.id === orderId) || null;
}

module.exports = {
  getAllProducts,
  getProductById,
  getProductsByCategory,
  searchProducts,
  getCategories,
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  createOrder,
  getOrders,
  getOrderById,
};
