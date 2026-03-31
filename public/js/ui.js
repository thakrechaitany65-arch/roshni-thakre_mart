// ========================================
// Agent 3: UI Rendering Functions
// ========================================

// ---- Render Categories ----
function renderCategories(categories) {
  const grid = document.getElementById('categories-grid');
  grid.innerHTML = categories.map(cat => `
    <div class="category-card" data-category="${cat.slug}" style="--cat-color: ${cat.color}20;">
      <span class="category-icon">${cat.icon}</span>
      <span class="category-name">${cat.name}</span>
      <span class="category-count">${cat.count} items</span>
    </div>
  `).join('');
}

// ---- Render Product Cards ----
function renderProducts(products) {
  const grid = document.getElementById('products-grid');
  const empty = document.getElementById('empty-products');

  if (products.length === 0) {
    grid.classList.add('hidden');
    empty.classList.remove('hidden');
    return;
  }

  grid.classList.remove('hidden');
  empty.classList.add('hidden');

  grid.innerHTML = products.map((p, i) => {
    const stars = getStarRating(p.rating);
    return `
      <div class="product-card" style="animation-delay: ${i * 0.05}s">
        <div class="product-image">
          <span>${p.image}</span>
          ${p.rating >= 4.8 ? '<span class="product-badge">⭐ Top Rated</span>' : ''}
        </div>
        <div class="product-info">
          <span class="product-category">${p.category}</span>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-desc">${p.description}</p>
          <div class="product-rating">
            <span class="product-stars">${stars}</span>
            <span>${p.rating}</span>
            <span>(${p.reviews})</span>
          </div>
          <div class="product-footer">
            <div>
              <span class="product-price">₹${p.price.toFixed(2)}</span>
              <span class="product-unit"> / ${p.unit}</span>
            </div>
            <button class="add-to-cart-btn" data-id="${p.id}" data-name="${p.name}" onclick="handleAddToCart(this)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              Add
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function getStarRating(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

// ---- Add to Cart Handler ----
async function handleAddToCart(btn) {
  const id = btn.dataset.id;
  const name = btn.dataset.name;

  btn.classList.add('added');
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
    Added!
  `;

  await cartManager.add(id, name);

  setTimeout(() => {
    btn.classList.remove('added');
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
        <path d="M12 5v14M5 12h14"/>
      </svg>
      Add
    `;
  }, 1200);
}

// ---- Render Cart Items ----
function renderCartItems(cartData) {
  const itemsEl = document.getElementById('cart-items');
  const emptyEl = document.getElementById('cart-empty');
  const footerEl = document.getElementById('cart-footer');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');

  if (!cartData.items || cartData.items.length === 0) {
    itemsEl.innerHTML = '';
    emptyEl.classList.remove('hidden');
    footerEl.classList.add('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  footerEl.classList.remove('hidden');

  itemsEl.innerHTML = cartData.items.map(item => {
    if (!item.product) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-icon">${item.product.image}</div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.product.name}</div>
          <div class="cart-item-price">₹${item.product.price.toFixed(2)} / ${item.product.unit}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="cartManager.updateQty('${item.productId}', ${item.quantity - 1})">−</button>
            <span class="cart-item-qty">${item.quantity}</span>
            <button class="qty-btn" onclick="cartManager.updateQty('${item.productId}', ${item.quantity + 1})">+</button>
          </div>
        </div>
        <div class="cart-item-actions">
          <span class="cart-item-subtotal">₹${item.subtotal.toFixed(2)}</span>
          <button class="cart-item-remove" onclick="cartManager.remove('${item.productId}')" title="Remove">🗑️</button>
        </div>
      </div>
    `;
  }).join('');

  subtotalEl.textContent = `₹${cartData.total.toFixed(2)}`;
  totalEl.textContent = `₹${cartData.total.toFixed(2)}`;
}

// ---- Render Orders ----
function renderOrders(orders) {
  const list = document.getElementById('orders-list');
  if (orders.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📦</div>
        <h3>No orders yet</h3>
        <p>Your order history will appear here</p>
      </div>
    `;
    return;
  }

  list.innerHTML = orders.map(order => `
    <div class="order-card">
      <div class="order-card-header">
        <span class="order-id">Order #${order.id.slice(0, 8).toUpperCase()}</span>
        <span class="order-status">${order.status}</span>
      </div>
      <div class="order-items-list">
        ${order.items.map(item => `
          <div class="order-item-row">
            <span>${item.name} × ${item.quantity}</span>
            <span>₹${item.subtotal.toFixed(2)}</span>
          </div>
        `).join('')}
      </div>
      <div class="order-total-row">
        <span>Total</span>
        <span>₹${order.total.toFixed(2)}</span>
      </div>
    </div>
  `).join('');
}

// ---- Render Order Confirmation ----
function renderOrderConfirmation(order) {
  const card = document.getElementById('order-details-card');
  const deliveryTime = new Date(order.estimatedDelivery).toLocaleTimeString([], { hour: '2-digit', minute:'2-digit' });

  card.innerHTML = `
    <div class="order-detail-row">
      <span>Order ID</span>
      <span>#${order.id.slice(0, 8).toUpperCase()}</span>
    </div>
    <div class="order-detail-row">
      <span>Items</span>
      <span>${order.itemCount} items</span>
    </div>
    <div class="order-detail-row">
      <span>Total</span>
      <span style="color: var(--primary-light);">₹${order.total.toFixed(2)}</span>
    </div>
    <div class="order-detail-row">
      <span>Status</span>
      <span style="color: var(--primary-light);">✅ ${order.status}</span>
    </div>
    <div class="order-detail-row">
      <span>Est. Delivery</span>
      <span>${deliveryTime}</span>
    </div>
  `;
}
