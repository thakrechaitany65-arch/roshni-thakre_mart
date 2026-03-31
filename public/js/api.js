// ========================================
// Agent 4: API Client - Frontend ↔ Backend
// ========================================

const API_BASE = '/api';

const api = {
  // ---- Products ----
  async getProducts(filters = {}) {
    const params = new URLSearchParams();
    if (filters.category) params.set('category', filters.category);
    if (filters.search) params.set('search', filters.search);
    const query = params.toString() ? `?${params}` : '';
    const res = await fetch(`${API_BASE}/products${query}`);
    const data = await res.json();
    return data.data;
  },

  async getCategories() {
    const res = await fetch(`${API_BASE}/products/categories`);
    const data = await res.json();
    return data.data;
  },

  async getProduct(id) {
    const res = await fetch(`${API_BASE}/products/${id}`);
    const data = await res.json();
    return data.data;
  },

  // ---- Cart ----
  async getCart() {
    const res = await fetch(`${API_BASE}/cart`);
    const data = await res.json();
    return data.data;
  },

  async addToCart(productId, quantity = 1) {
    const res = await fetch(`${API_BASE}/cart/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity }),
    });
    const data = await res.json();
    return data.data;
  },

  async updateCartItem(productId, quantity) {
    const res = await fetch(`${API_BASE}/cart/update`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity }),
    });
    const data = await res.json();
    return data.data;
  },

  async removeFromCart(productId) {
    const res = await fetch(`${API_BASE}/cart/remove/${productId}`, {
      method: 'DELETE',
    });
    const data = await res.json();
    return data.data;
  },

  async clearCart() {
    const res = await fetch(`${API_BASE}/cart/clear`, {
      method: 'DELETE',
    });
    const data = await res.json();
    return data.data;
  },

  // ---- Orders ----
  async placeOrder(deliveryInfo) {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deliveryInfo }),
    });
    const data = await res.json();
    return data.data;
  },

  async getOrders() {
    const res = await fetch(`${API_BASE}/orders`);
    const data = await res.json();
    return data.data;
  },
};
