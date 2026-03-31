// ========================================
// Agent 3: Cart State Management
// ========================================

const cartManager = {
  cartData: { items: [], total: 0, count: 0 },

  async load() {
    try {
      this.cartData = await api.getCart();
      this.updateUI();
    } catch (e) {
      console.error('Failed to load cart:', e);
    }
  },

  async add(productId, productName) {
    try {
      this.cartData = await api.addToCart(productId);
      this.updateUI();
      showToast(`${productName} added to cart`, '✅');
    } catch (e) {
      console.error('Failed to add to cart:', e);
      showToast('Failed to add item', '❌');
    }
  },

  async updateQty(productId, quantity) {
    try {
      this.cartData = await api.updateCartItem(productId, quantity);
      this.updateUI();
    } catch (e) {
      console.error('Failed to update cart:', e);
    }
  },

  async remove(productId) {
    try {
      this.cartData = await api.removeFromCart(productId);
      this.updateUI();
      showToast('Item removed from cart', '🗑️');
    } catch (e) {
      console.error('Failed to remove from cart:', e);
    }
  },

  async clear() {
    try {
      this.cartData = await api.clearCart();
      this.updateUI();
      showToast('Cart cleared', '🧹');
    } catch (e) {
      console.error('Failed to clear cart:', e);
    }
  },

  updateUI() {
    const badge = document.getElementById('cart-badge');
    const count = this.cartData.count || 0;

    if (count > 0) {
      badge.textContent = count;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }

    renderCartItems(this.cartData);
  },

  getTotal() {
    return this.cartData.total || 0;
  },

  isEmpty() {
    return !this.cartData.items || this.cartData.items.length === 0;
  }
};

// ---- Toast Notifications ----
function showToast(message, icon = '✅') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span class="toast-message">${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}
