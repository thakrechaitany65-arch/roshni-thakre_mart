// ========================================
// Agent 4: Main App - Integration & Events
// ========================================

(async function () {
  'use strict';

  // ---- State ----
  let activeCategory = null;
  let allProducts = [];

  // ---- DOM Elements ----
  const $ = (sel) => document.getElementById(sel);

  const searchInput    = $('search-input');
  const searchClear    = $('search-clear');
  const cartToggle     = $('cart-toggle');
  const cartOverlay    = $('cart-overlay');
  const cartSidebar    = $('cart-sidebar');
  const cartClose      = $('cart-close');
  const checkoutBtn    = $('checkout-btn');
  const clearCartBtn   = $('clear-cart-btn');
  const checkoutOverlay = $('checkout-overlay');
  const checkoutClose  = $('checkout-close');
  const checkoutForm   = $('checkout-form');
  const showAllBtn     = $('show-all-btn');
  const heroShopBtn    = $('hero-shop-btn');
  const logo           = $('logo');
  const productsTitle  = $('products-title');
  const productsSubtitle = $('products-subtitle');

  // ---- Initialize ----
  async function init() {
    try {
      // Load categories
      const categories = await api.getCategories();
      renderCategories(categories);

      // Load all products
      allProducts = await api.getProducts();
      renderProducts(allProducts);

      // Load cart
      await cartManager.load();

      // Bind events
      bindEvents();
    } catch (err) {
      console.error('Init failed:', err);
    }
  }

  // ---- Event Bindings ----
  function bindEvents() {
    // Search
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      const val = e.target.value.trim();
      searchClear.classList.toggle('hidden', !val);

      searchTimeout = setTimeout(async () => {
        if (val) {
          activeCategory = null;
          clearActiveCategory();
          const results = await api.getProducts({ search: val });
          renderProducts(results);
          productsTitle.textContent = `Search: "${val}"`;
          productsSubtitle.textContent = `${results.length} result${results.length !== 1 ? 's' : ''} found`;
          showAllBtn.style.display = 'inline-flex';
        } else {
          showAll();
        }
      }, 300);
    });

    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchClear.classList.add('hidden');
      showAll();
    });

    // Category clicks
    document.getElementById('categories-grid').addEventListener('click', async (e) => {
      const card = e.target.closest('.category-card');
      if (!card) return;
      const category = card.dataset.category;

      if (activeCategory === category) {
        showAll();
        return;
      }

      activeCategory = category;
      clearActiveCategory();
      card.classList.add('active');

      const products = await api.getProducts({ category });
      renderProducts(products);

      const catName = card.querySelector('.category-name').textContent;
      productsTitle.textContent = catName;
      productsSubtitle.textContent = `${products.length} items available`;
      showAllBtn.style.display = 'inline-flex';
      searchInput.value = '';
      searchClear.classList.add('hidden');

      document.getElementById('products-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Footer category links
    document.querySelectorAll('[data-category]').forEach(link => {
      link.addEventListener('click', async (e) => {
        e.preventDefault();
        const cat = link.dataset.category;
        if (!cat) return;
        activeCategory = cat;
        clearActiveCategory();
        const catCard = document.querySelector(`.category-card[data-category="${cat}"]`);
        if (catCard) catCard.classList.add('active');
        const products = await api.getProducts({ category: cat });
        renderProducts(products);
        productsTitle.textContent = link.textContent;
        productsSubtitle.textContent = `${products.length} items available`;
        showAllBtn.style.display = 'inline-flex';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Show All button
    showAllBtn.addEventListener('click', () => showAll());

    // Hero shop button
    heroShopBtn.addEventListener('click', () => {
      document.getElementById('categories-section').scrollIntoView({ behavior: 'smooth' });
    });

    // Logo click -> reset
    logo.addEventListener('click', () => {
      showAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ---- Cart sidebar ----
    cartToggle.addEventListener('click', openCart);
    cartOverlay.addEventListener('click', closeCart);
    cartClose.addEventListener('click', closeCart);

    // Checkout
    checkoutBtn.addEventListener('click', () => {
      closeCart();
      openCheckout();
    });

    clearCartBtn.addEventListener('click', async () => {
      await cartManager.clear();
    });

    // Checkout modal
    checkoutClose.addEventListener('click', closeCheckout);
    checkoutOverlay.addEventListener('click', (e) => {
      if (e.target === checkoutOverlay) closeCheckout();
    });

    // Checkout form submit
    checkoutForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const deliveryInfo = {
        name: $('delivery-name').value,
        address: $('delivery-address').value,
        city: $('delivery-city').value,
        zip: $('delivery-zip').value,
        phone: $('delivery-phone').value,
        notes: $('delivery-notes').value,
      };

      const placeBtn = $('place-order-btn');
      placeBtn.disabled = true;
      placeBtn.textContent = '⏳ Placing Order...';

      try {
        const order = await api.placeOrder(deliveryInfo);
        await cartManager.load();

        // Show confirmation
        $('checkout-form-view').classList.add('hidden');
        $('order-confirmation-view').classList.remove('hidden');
        renderOrderConfirmation(order);

        showToast('Order placed successfully! 🎉', '🛒');
      } catch (err) {
        console.error('Order failed:', err);
        showToast('Failed to place order', '❌');
        placeBtn.disabled = false;
        placeBtn.textContent = '🛒 Place Order';
      }
    });

    // Continue shopping after order
    $('continue-shopping-btn').addEventListener('click', () => {
      closeCheckout();
      resetCheckoutForm();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCart();
        closeCheckout();
      }
    });
  }

  // ---- Helpers ----
  function showAll() {
    activeCategory = null;
    clearActiveCategory();
    renderProducts(allProducts);
    productsTitle.textContent = 'All Products';
    productsSubtitle.textContent = 'Fresh picks curated for you';
    showAllBtn.style.display = 'none';
    searchInput.value = '';
    searchClear.classList.add('hidden');
  }

  function clearActiveCategory() {
    document.querySelectorAll('.category-card.active').forEach(c => c.classList.remove('active'));
  }

  function openCart() {
    cartOverlay.classList.remove('hidden');
    cartSidebar.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartOverlay.classList.add('hidden');
    cartSidebar.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function openCheckout() {
    $('checkout-order-total').textContent = `₹${cartManager.getTotal().toFixed(2)}`;
    checkoutOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeCheckout() {
    checkoutOverlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function resetCheckoutForm() {
    checkoutForm.reset();
    $('checkout-form-view').classList.remove('hidden');
    $('order-confirmation-view').classList.add('hidden');
    $('place-order-btn').disabled = false;
    $('place-order-btn').textContent = '🛒 Place Order';
  }

  // ---- Start ----
  init();
})();
