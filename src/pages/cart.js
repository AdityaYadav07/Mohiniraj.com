
/* =========================================
   MOHINIRAJ - SHOPPING CART PAGE
   ========================================= */

import {
  getCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  getCartTotal,
  updateCartCount
} from '../utils/cartStore.js';

import '../css/cart.css';

/* =========================================
   CONFIGURATION
   ========================================= */

const WHATSAPP_NUMBER = '918530444266';

/* =========================================
   HELPERS
   ========================================= */

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Number(price) || 0);
}

function escapeHTML(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function getItemId(item) {
  return String(item.id || item.slug || '');
}

function getItemQuantity(item) {
  return Math.max(1, Number(item.quantity) || 1);
}

/* =========================================
   CART PAGE HTML
   ========================================= */

export function CartPage() {
  return `
    <main class="cart-page">

      <section class="cart-hero">
        <div class="container">
          <div class="cart-hero-content">

            <span class="cart-eyebrow">
              <i class="bi bi-bag-check"></i>
              YOUR SHOPPING CART
            </span>

            <h1>Your <span>Cart</span></h1>

            <p>
              Review your selected rangoli stencil designs
              and place your order easily through WhatsApp.
            </p>

            <nav class="cart-breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <i class="bi bi-chevron-right"></i>
              <span>Shopping Cart</span>
            </nav>

          </div>
        </div>
      </section>

      <section class="cart-section">
        <div class="container">

          <div class="cart-section-heading">
            <div>
              <span class="cart-section-eyebrow">SHOPPING BAG</span>
              <h2>Review & Place Your Order</h2>
              <p>
                Check your products and enter your delivery details.
              </p>
            </div>

            <span class="cart-item-count" id="cart-item-count">
              0 Items
            </span>
          </div>

          <div
            class="cart-message"
            id="cart-message"
            role="status"
            aria-live="polite"
          ></div>

          <!-- EMPTY CART -->

          <div class="cart-empty" id="cart-empty" hidden>
            <div class="cart-empty-icon">
              <i class="bi bi-bag-x"></i>
            </div>

            <h2>Your cart is empty</h2>

            <p>
              You haven't added any rangoli stencil designs yet.
              Explore our collection and find your favourite design.
            </p>

            <a href="/designs" class="cart-continue-btn">
              <i class="bi bi-grid"></i>
              Explore Designs
            </a>
          </div>

          <!-- CART CONTENT -->

          <div class="cart-layout" id="cart-content" hidden>

            <div class="cart-products-column">

              <div class="cart-products-heading">
                <h3>Your Selected Products</h3>

                <button
                  type="button"
                  class="cart-clear-btn"
                  data-cart-action="clear"
                >
                  <i class="bi bi-trash3"></i>
                  Clear Cart
                </button>
              </div>

              <div id="cart-products" class="cart-products"></div>

              <a href="/designs" class="cart-continue-link">
                <i class="bi bi-arrow-left"></i>
                Continue Shopping
              </a>

            </div>

            <aside class="cart-summary">

              <h3>Order Summary</h3>

              <div class="cart-summary-row">
                <span>Subtotal</span>
                <strong id="cart-subtotal">₹0</strong>
              </div>

              <div class="cart-summary-row">
                <span>Delivery</span>
                <strong class="cart-free-delivery">FREE</strong>
              </div>

              <div class="cart-summary-divider"></div>

              <div class="cart-summary-total">
                <span>Total Amount</span>
                <strong id="cart-total">₹0</strong>
              </div>

              <p class="cart-summary-note">
                Final delivery charges, if applicable, will be
                confirmed before dispatch.
              </p>

              <button
                type="button"
                class="cart-checkout-btn"
                id="cart-checkout-btn"
              >
                Enter Delivery Details
                <i class="bi bi-arrow-right"></i>
              </button>

              <div class="cart-summary-trust">
                <span>
                  <i class="bi bi-shield-check"></i>
                  Safe Order Enquiry
                </span>

                <span>
                  <i class="bi bi-whatsapp"></i>
                  WhatsApp Ordering
                </span>
              </div>

            </aside>

          </div>

          <!-- DELIVERY DETAILS -->

          <section
            class="cart-delivery-section"
            id="cart-delivery-section"
            hidden
          >

            <div class="cart-delivery-heading">
              <span class="cart-section-eyebrow">ALMOST DONE</span>
              <h2>Delivery Details</h2>

              <p>
                Enter your contact and delivery information
                to place your order.
              </p>
            </div>

            <form id="cart-order-form" class="cart-delivery-form">

              <div class="cart-form-grid">

                <div class="cart-form-group">
                  <label for="cart-name">
                    Full Name <span>*</span>
                  </label>

                  <input
                    type="text"
                    id="cart-name"
                    name="name"
                    placeholder="Enter your full name"
                    autocomplete="name"
                    required
                  >
                </div>

                <div class="cart-form-group">
                  <label for="cart-phone">
                    Mobile Number <span>*</span>
                  </label>

                  <input
                    type="tel"
                    id="cart-phone"
                    name="phone"
                    placeholder="10-digit mobile number"
                    inputmode="numeric"
                    pattern="[6-9][0-9]{9}"
                    maxlength="10"
                    autocomplete="tel"
                    required
                  >
                </div>

                <div class="cart-form-group">
                  <label for="cart-city">
                    City <span>*</span>
                  </label>

                  <input
                    type="text"
                    id="cart-city"
                    name="city"
                    placeholder="Enter your city"
                    autocomplete="address-level2"
                    required
                  >
                </div>

                <div class="cart-form-group">
                  <label for="cart-email">Email Address</label>

                  <input
                    type="email"
                    id="cart-email"
                    name="email"
                    placeholder="Enter your email (optional)"
                    autocomplete="email"
                  >
                </div>

                <div class="cart-form-group cart-form-full">
                  <label for="cart-address">
                    Complete Delivery Address <span>*</span>
                  </label>

                  <textarea
                    id="cart-address"
                    name="address"
                    rows="3"
                    placeholder="House number, street, area, landmark and PIN code"
                    autocomplete="street-address"
                    required
                  ></textarea>
                </div>

                <div class="cart-form-group cart-form-full">
                  <label for="cart-notes">
                    Additional Notes
                  </label>

                  <textarea
                    id="cart-notes"
                    name="notes"
                    rows="2"
                    placeholder="Any special instructions (optional)"
                  ></textarea>
                </div>

              </div>

              <div class="cart-form-actions">

                <button
                  type="button"
                  class="cart-back-btn"
                  id="cart-back-btn"
                >
                  <i class="bi bi-arrow-left"></i>
                  Back to Cart
                </button>

                <button
                  type="submit"
                  class="cart-place-order-btn"
                >
                  <i class="bi bi-whatsapp"></i>
                  Place Order on WhatsApp
                </button>

              </div>

              <p class="cart-form-note">
                By placing your order, you will be redirected to
                WhatsApp with your order details.
              </p>

            </form>
          </section>

        </div>
      </section>

    </main>
  `;
}

/* =========================================
   RENDER CART PRODUCTS
   ========================================= */

function renderCart() {
  const productsContainer = document.getElementById('cart-products');
  const cartContent = document.getElementById('cart-content');
  const emptyCart = document.getElementById('cart-empty');
  const deliverySection = document.getElementById('cart-delivery-section');

  if (!productsContainer || !cartContent || !emptyCart) return;

  const cart = getCart();

  const itemCount = cart.reduce(
    (total, item) => total + getItemQuantity(item),
    0
  );

  const total = getCartTotal();

  const countElement = document.getElementById('cart-item-count');
  const subtotalElement = document.getElementById('cart-subtotal');
  const totalElement = document.getElementById('cart-total');

  if (countElement) {
    countElement.textContent =
      `${itemCount} ${itemCount === 1 ? 'Item' : 'Items'}`;
  }

  if (subtotalElement) {
    subtotalElement.textContent = formatPrice(total);
  }

  if (totalElement) {
    totalElement.textContent = formatPrice(total);
  }

  updateCartCount();

  if (cart.length === 0) {
    productsContainer.innerHTML = '';
    cartContent.hidden = true;
    emptyCart.hidden = false;

    if (deliverySection) {
      deliverySection.hidden = true;
    }

    return;
  }

  emptyCart.hidden = true;
  cartContent.hidden = false;

  productsContainer.innerHTML = cart.map((item) => {
    const quantity = getItemQuantity(item);
    const itemTotal = Number(item.price) * quantity;
    const id = escapeHTML(getItemId(item));
    const image = item.image ? escapeHTML(item.image) : '';

    return `
      <article class="cart-product-card">

        <div class="cart-product-image">
          ${
            image
              ? `<img
                   src="${image}"
                   alt="${escapeHTML(item.name)}"
                   loading="lazy"
                 >`
              : `<div class="cart-product-placeholder">
                   <i class="bi bi-flower1"></i>
                 </div>`
          }
        </div>

        <div class="cart-product-details">

          <h4>${escapeHTML(item.name)}</h4>

          ${
            item.size
              ? `<p class="cart-product-size">
                   Size: ${escapeHTML(item.size)}
                 </p>`
              : ''
          }

          <p class="cart-product-price">
            ${formatPrice(item.price)} each
          </p>

          <div class="cart-product-controls">

            <div class="cart-quantity-control">

              <button
                type="button"
                data-cart-action="decrease"
                data-id="${id}"
                aria-label="Decrease quantity"
                ${quantity <= 1 ? 'disabled' : ''}
              >
                <i class="bi bi-dash"></i>
              </button>

              <span>${quantity}</span>

              <button
                type="button"
                data-cart-action="increase"
                data-id="${id}"
                aria-label="Increase quantity"
              >
                <i class="bi bi-plus"></i>
              </button>

            </div>

            <button
              type="button"
              class="cart-remove-btn"
              data-cart-action="remove"
              data-id="${id}"
            >
              <i class="bi bi-trash3"></i>
              Remove
            </button>

          </div>

        </div>

        <div class="cart-product-total">
          <span>Item Total</span>
          <strong>${formatPrice(itemTotal)}</strong>
        </div>

      </article>
    `;
  }).join('');
}

/* =========================================
   CART MESSAGE
   ========================================= */

function showCartMessage(message) {
  const messageElement = document.getElementById('cart-message');

  if (!messageElement) return;

  messageElement.textContent = message;
  messageElement.classList.add('is-visible');

  window.clearTimeout(showCartMessage.timer);

  showCartMessage.timer = window.setTimeout(() => {
    messageElement.classList.remove('is-visible');
    messageElement.textContent = '';
  }, 2500);
}

/* =========================================
   WHATSAPP ORDER MESSAGE
   ========================================= */

function createWhatsAppMessage(customer) {
  const cart = getCart();
  const total = getCartTotal();

  const productLines = cart.map((item, index) => {
    const quantity = getItemQuantity(item);
    const itemTotal = Number(item.price) * quantity;

    return [
      `${index + 1}. ${item.name}`,
      item.size ? `   Size: ${item.size}` : '',
      `   Price: ${formatPrice(item.price)}`,
      `   Quantity: ${quantity}`,
      `   Amount: ${formatPrice(itemTotal)}`
    ].filter(Boolean).join('\n');
  });

  return [
    '*NEW ORDER - MOHINIRAJ RANGOLI*',
    '',
    '*CUSTOMER DETAILS*',
    `Name: ${customer.name}`,
    `Mobile: ${customer.phone}`,
    `City: ${customer.city}`,
    `Email: ${customer.email || 'Not provided'}`,
    `Address: ${customer.address}`,
    `Additional Notes: ${customer.notes || 'None'}`,
    '',
    '*ORDER DETAILS*',
    ...productLines,
    '',
    '*PAYMENT SUMMARY*',
    `Subtotal: ${formatPrice(total)}`,
    'Delivery: To be confirmed',
    `Total Product Amount: ${formatPrice(total)}`,
    '',
    'Please confirm my order and delivery charges.',
    'Thank you!'
  ].join('\n');
}

/* =========================================
   INITIALIZE CART PAGE
   ========================================= */

export function initCartPage() {
  const pageRoot = document.getElementById('page-root');

  if (!pageRoot) return;

  // Prevent duplicate initialization
  if (pageRoot.dataset.cartPageReady === '1') {
    renderCart();
    return;
  }

  pageRoot.dataset.cartPageReady = '1';

  // Render page
  pageRoot.innerHTML = CartPage();

  renderCart();

  /* -----------------------------------------
     CART BUTTON EVENTS
  ----------------------------------------- */

  pageRoot.addEventListener('click', (event) => {
    const actionButton = event.target.closest('[data-cart-action]');

    if (!actionButton || !pageRoot.contains(actionButton)) return;

    const action = actionButton.dataset.cartAction;
    const id = actionButton.dataset.id;

    if (action === 'increase') {
      updateQuantity(id, 1);
      showCartMessage('Quantity updated successfully.');
    }

    if (action === 'decrease') {
      updateQuantity(id, -1);
      showCartMessage('Quantity updated successfully.');
    }

    if (action === 'remove') {
      removeFromCart(id);
      showCartMessage('Product removed from cart.');
    }

    if (action === 'clear') {
      clearCart();
      showCartMessage('Your cart has been cleared.');
    }
  });

  /* -----------------------------------------
     CHECKOUT BUTTON
  ----------------------------------------- */

  const checkoutButton = document.getElementById('cart-checkout-btn');
  const deliverySection = document.getElementById('cart-delivery-section');

  checkoutButton?.addEventListener('click', () => {
    if (getCart().length === 0) {
      showCartMessage('Please add a product to your cart first.');
      return;
    }

    if (deliverySection) {
      deliverySection.hidden = false;

      deliverySection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });

  /* -----------------------------------------
     BACK TO CART BUTTON
  ----------------------------------------- */

  const backButton = document.getElementById('cart-back-btn');

  backButton?.addEventListener('click', () => {
    deliverySection.hidden = true;

    document.getElementById('cart-content')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });

  /* -----------------------------------------
     ORDER FORM SUBMIT
  ----------------------------------------- */

  const orderForm = document.getElementById('cart-order-form');

  orderForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    if (getCart().length === 0) {
      showCartMessage('Your cart is empty.');
      return;
    }

    if (!orderForm.reportValidity()) return;

    const formData = new FormData(orderForm);

    const customer = {
      name: String(formData.get('name') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      city: String(formData.get('city') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      address: String(formData.get('address') || '').trim(),
      notes: String(formData.get('notes') || '').trim()
    };

    if (!/^[6-9][0-9]{9}$/.test(customer.phone)) {
      showCartMessage('Please enter a valid 10-digit mobile number.');
      return;
    }

    const message = createWhatsAppMessage(customer);

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp without clearing the cart.
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
  });

  /* -----------------------------------------
     CART STORAGE UPDATE
  ----------------------------------------- */

  window.addEventListener('cartUpdated', renderCart);

  updateCartCount();
}
