
/* =========================================
   MOHINIRAJ - WISHLIST PAGE
========================================= */

import {
  getWishlist,
  removeFromWishlist,
  clearWishlist,
  updateWishlistCount
} from '../utils/wishlistStore.js';

import {
  addToCart,
  updateCartCount
} from '../utils/cartStore.js';

import { formatPrice } from './designs/designs-data.js';

/* =========================================
   HELPERS
========================================= */

const escapeHTML = (value) => {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

function wishlistToast(message) {
  let toast = document.querySelector('.wishlist-toast');

  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'wishlist-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(wishlistToast.timer);

  wishlistToast.timer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2500);
}

/* =========================================
   EMPTY WISHLIST
========================================= */

function emptyWishlistHTML() {
  return `
    <div class="wishlist-empty">

      <div class="wishlist-empty-icon">
        <i class="bi bi-heart"></i>
      </div>

      <span class="wishlist-empty-label">
        YOUR COLLECTION
      </span>

      <h2>Your wishlist is waiting</h2>

      <p>
        Save your favourite rangoli stencil designs here.
        You can come back anytime to explore and shop your favourites.
      </p>

      <a href="/designs" class="wishlist-shop-btn">
        <i class="bi bi-grid"></i>
        Explore Designs
        <i class="bi bi-arrow-right"></i>
      </a>

    </div>
  `;
}

/* =========================================
   WISHLIST PRODUCT CARD
========================================= */

function wishlistCardHTML(product, index) {
  const id = escapeHTML(product.id);
  const name = escapeHTML(product.name);
  const image = escapeHTML(product.image);
  const url = escapeHTML(product.url || '/designs');
  const price = Number(product.price) || 0;

  return `
    <div class="col-12 col-sm-6 col-lg-4 wishlist-card-col">

      <article class="wishlist-card" style="--wishlist-index:${index}">

        <div class="wishlist-card-image">

          <a href="${url}" class="wishlist-image-link">
            ${
              image
                ? `<img
                    src="${image}"
                    alt="${name}"
                    loading="lazy"
                  >`
                : `<div class="wishlist-image-placeholder">
                    <i class="bi bi-flower1"></i>
                  </div>`
            }
          </a>

          <button
            type="button"
            class="wishlist-remove-btn"
            data-wishlist-remove="${id}"
            aria-label="Remove ${name} from wishlist"
            title="Remove from wishlist"
          >
            <i class="bi bi-trash3"></i>
          </button>

          <span class="wishlist-saved-label">
            <i class="bi bi-heart-fill"></i>
            Saved
          </span>

        </div>

        <div class="wishlist-card-body">

          <span class="wishlist-card-category">
            MOHINIRAJ COLLECTION
          </span>

          <h3>
            <a href="${url}">${name}</a>
          </h3>

          <div class="wishlist-card-price">
            ${formatPrice(price)}
          </div>

          <div class="wishlist-card-actions">

            <button
              type="button"
              class="wishlist-add-cart-btn"
              data-wishlist-cart="${id}"
            >
              <i class="bi bi-cart3"></i>
              Add to Cart
            </button>

            <button
              type="button"
              class="wishlist-buy-btn"
              data-wishlist-buy="${id}"
            >
              Buy Now
              <i class="bi bi-arrow-right"></i>
            </button>

          </div>

        </div>

      </article>

    </div>
  `;
}

/* =========================================
   WISHLIST CONTENT
========================================= */

function renderWishlistContent() {
  const grid = document.querySelector('#wishlistGrid');
  const empty = document.querySelector('#wishlistEmpty');
  const count = document.querySelector('#wishlistProductCount');
  const clearButton = document.querySelector('#wishlistClearAll');

  if (!grid || !empty) return;

  const wishlist = getWishlist();

  if (count) {
    count.textContent = wishlist.length;
  }

  if (wishlist.length === 0) {
    grid.innerHTML = '';
    grid.hidden = true;

    empty.innerHTML = emptyWishlistHTML();
    empty.hidden = false;

    if (clearButton) {
      clearButton.hidden = true;
    }

    updateWishlistCount();
    return;
  }

  empty.hidden = true;
  grid.hidden = false;

  grid.innerHTML = wishlist
    .map((product, index) => wishlistCardHTML(product, index))
    .join('');

  if (clearButton) {
    clearButton.hidden = false;
  }

  updateWishlistCount();
}

/* =========================================
   FIND WISHLIST PRODUCT
========================================= */

function findWishlistProduct(id) {
  return getWishlist().find(
    (product) => product.id === String(id)
  );
}

/* =========================================
   ADD TO CART
========================================= */

function handleWishlistCart(id, buyNow = false) {
  const product = findWishlistProduct(id);

  if (!product) {
    wishlistToast('Product not found in wishlist.');
    renderWishlistContent();
    return;
  }

  const added = addToCart({
    id: product.id,
    slug: product.slug || product.id,
    name: product.name,
    price: Number(product.price),
    image: product.image || '',
    size: product.size || '',
    url: product.url || '/designs'
  }, buyNow);

  if (!added) {
    wishlistToast('Unable to add product. Please try again.');
    return;
  }

  updateCartCount();

  if (!buyNow) {
    wishlistToast(`${product.name} added to cart.`);
  }
}

/* =========================================
   REMOVE PRODUCT
========================================= */

function handleRemoveProduct(id) {
  const removed = removeFromWishlist(id);

  if (removed) {
    wishlistToast('Product removed from wishlist.');
  }

  renderWishlistContent();
}

/* =========================================
   WISHLIST PAGE TEMPLATE
========================================= */

export function WishlistPage() {
  return `
    <main class="wishlist-page">

      <!-- HERO -->
      <section class="wishlist-hero">

        <div class="wishlist-hero-decoration" aria-hidden="true">
          <span class="wishlist-hero-circle circle-one"></span>
          <span class="wishlist-hero-circle circle-two"></span>
          <span class="wishlist-hero-flower flower-one"></span>
          <span class="wishlist-hero-flower flower-two"></span>
        </div>

        <div class="container">

          <div class="wishlist-hero-content">

            <span class="wishlist-eyebrow">
              <i class="bi bi-heart-fill"></i>
              YOUR PERSONAL COLLECTION
            </span>

            <h1>
              Your <span>Wishlist</span>
            </h1>

            <p>
              All your favourite rangoli stencil designs,
              saved together in one beautiful place.
            </p>

            <div class="wishlist-breadcrumb">
              <a href="/">Home</a>
              <i class="bi bi-chevron-right"></i>
              <span>Wishlist</span>
            </div>

          </div>

        </div>

      </section>

      <!-- WISHLIST PRODUCTS -->
      <section class="wishlist-section">

        <div class="container">

          <div class="wishlist-section-heading">

            <div>
              <span class="wishlist-section-eyebrow">
                YOUR FAVOURITES
              </span>

              <h2>
                Saved <span>Designs</span>
              </h2>

              <p>
                Keep your favourite designs close and shop whenever
                you are ready.
              </p>
            </div>

            <div class="wishlist-heading-actions">

              <div class="wishlist-total">
                <i class="bi bi-heart-fill"></i>

                <span>
                  <strong id="wishlistProductCount">0</strong>
                  Items
                </span>
              </div>

              <button
                type="button"
                id="wishlistClearAll"
                class="wishlist-clear-btn"
                hidden
              >
                <i class="bi bi-trash3"></i>
                Clear All
              </button>

            </div>

          </div>

          <div
            class="row g-4 wishlist-grid"
            id="wishlistGrid"
          ></div>

          <div
            id="wishlistEmpty"
            class="wishlist-empty-wrapper"
            hidden
          ></div>

        </div>

      </section>

      <!-- BOTTOM CTA -->
      <section class="wishlist-bottom-cta">

        <div class="container">

          <div class="wishlist-bottom-inner">

            <div class="wishlist-bottom-icon">
              <i class="bi bi-flower1"></i>
            </div>

            <div class="wishlist-bottom-content">
              <h2>Looking for more beautiful designs?</h2>

              <p>
                Explore our complete rangoli stencil collection.
              </p>
            </div>

            <a href="/designs" class="wishlist-bottom-btn">
              Browse Collection
              <i class="bi bi-arrow-right"></i>
            </a>

          </div>

        </div>

      </section>

    </main>
  `;
}

/* =========================================
   INITIALIZE WISHLIST PAGE
========================================= */

export function initWishlistPage() {
  const page = document.querySelector('.wishlist-page');

  if (!page || page.dataset.initialized === '1') return;

  page.dataset.initialized = '1';

  renderWishlistContent();

  page.addEventListener('click', (event) => {

    // Remove single product
    const removeButton = event.target.closest(
      '[data-wishlist-remove]'
    );

    if (removeButton) {
      handleRemoveProduct(removeButton.dataset.wishlistRemove);
      return;
    }

    // Add to Cart
    const cartButton = event.target.closest(
      '[data-wishlist-cart]'
    );

    if (cartButton) {
      handleWishlistCart(cartButton.dataset.wishlistCart, false);
      return;
    }

    // Buy Now
    const buyButton = event.target.closest(
      '[data-wishlist-buy]'
    );

    if (buyButton) {
      handleWishlistCart(buyButton.dataset.wishlistBuy, true);
      return;
    }

    // Clear Wishlist
    const clearButton = event.target.closest('#wishlistClearAll');

    if (clearButton) {

      if (getWishlist().length === 0) return;

      const confirmed = window.confirm(
        'Are you sure you want to remove all wishlist products?'
      );

      if (!confirmed) return;

      clearWishlist();

      renderWishlistContent();

      wishlistToast('Your wishlist has been cleared.');

    }

  });

  // Sync changes from other pages or browser tabs
  window.addEventListener('wishlistUpdated', renderWishlistContent);

  window.addEventListener('storage', (event) => {
    if (event.key === 'mohiniraj:wishlist') {
      renderWishlistContent();
    }
  });

  updateWishlistCount();
  updateCartCount();
}
