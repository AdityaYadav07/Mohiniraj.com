
/* =========================================
   MOHINIRAJ - RANGOLI STENCIL COLLECTION
   ========================================= */

import AOS from 'aos';

import {
  designs,
  designCollections,
  designDetailPath,
  designWhatsAppLink,
  formatPrice,
  getDesignBySlug,
  getRelatedDesigns
} from './designs-data.js';

import {
  addToCart,
  updateCartCount
} from '../../utils/cartStore.js';

/* =========================================
   HELPERS
   ========================================= */

const escapeAttribute = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const showToast = (message) => {
  let toast = document.querySelector('.designs-toast');

  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'designs-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('is-visible');

  window.clearTimeout(showToast.timer);

  showToast.timer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
};

/* =========================================
   PRODUCT CARD
   ========================================= */

function createDesignCard(product, index = 0) {
  const path = designDetailPath(product.slug);
  const delay = Math.min(index * 55, 330);
  const price = formatPrice(product.price);

  return `
    <div
      class="col-12 col-sm-6 col-lg-4 designs-card-col"
      data-category="${escapeAttribute(product.categoryId)}"
      data-search="${escapeAttribute(product.searchText)}"
      data-aos="fade-up"
      data-aos-delay="${delay}"
    >

      <article class="bs-card design-card">

        <div class="bs-img-wrap">

          <span class="bs-img-rangoli" aria-hidden="true"></span>

          ${
            product.bestseller
              ? `<span class="bs-badge">
                   <i class="bi bi-star-fill" aria-hidden="true"></i>
                   Bestseller
                 </span>`
              : ''
          }

          <!-- Wishlist Button -->
          <button
            type="button"
            class="bs-fav-btn design-fav-btn"
            aria-label="Add ${escapeAttribute(product.name)} to your wishlist"
            aria-pressed="false"
            title="Add to wishlist"
            data-tooltip="Add to wishlist"
            data-wishlist-toggle
            data-id="${escapeAttribute(product.slug)}"
            data-slug="${escapeAttribute(product.slug)}"
            data-name="${escapeAttribute(product.name)}"
            data-price="${Number(product.price)}"
            data-image="${escapeAttribute(product.image)}"
            data-url="${escapeAttribute(path)}"
          >
            <i class="bi bi-heart" aria-hidden="true"></i>
          </button>

          <img
            src="${product.image}"
            alt="${escapeAttribute(product.name)} reusable rangoli stencil"
            class="bs-img"
            loading="lazy"
            width="600"
            height="600"
          >

          <a
            href="${path}"
            class="bs-img-link"
            aria-label="View details for ${escapeAttribute(product.name)}"
          ></a>

          <div class="bs-img-overlay">
            <a href="${path}" class="bs-view-btn">
              View details
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </a>
          </div>

        </div>

        <div class="bs-body">

          <p class="bs-category">${product.category}</p>

          <h3 class="bs-name">
            <a href="${path}">${product.name}</a>
          </h3>

          <p class="bs-size">
            <i class="bi bi-rulers" aria-hidden="true"></i>
            ${product.size}
          </p>

          <hr class="bs-divider">

          <div class="bs-price-wrap">
            <span class="bs-price-new">${price}</span>

            ${
              product.unit
                ? `<span class="design-price-unit">${product.unit}</span>`
                : ''
            }
          </div>

          <p class="bs-extra">Extra at actual cost</p>

          <hr class="bs-divider bs-divider-actions">

          <div class="bs-actions">

            <button
              type="button"
              class="bs-btn bs-btn-cart design-card-cart"
              data-slug="${escapeAttribute(product.slug)}"
              data-name="${escapeAttribute(product.name)}"
              data-price="${Number(product.price)}"
              data-size="${escapeAttribute(product.size)}"
              data-image="${escapeAttribute(product.image)}"
              aria-label="Add ${escapeAttribute(product.name)} to cart"
            >
              <i class="bi bi-cart3" aria-hidden="true"></i>
              <span>Add to Cart</span>
            </button>

            <button
              type="button"
              class="bs-btn bs-btn-buy design-buy-now"
              data-slug="${escapeAttribute(product.slug)}"
              data-name="${escapeAttribute(product.name)}"
              data-price="${Number(product.price)}"
              data-size="${escapeAttribute(product.size)}"
              data-image="${escapeAttribute(product.image)}"
              aria-label="Buy ${escapeAttribute(product.name)}"
            >
              Buy Now
            </button>

          </div>

        </div>

      </article>

    </div>
  `;
}

/* =========================================
   COLLECTION PAGE
   ========================================= */

export function DesignsPage() {
  return `
    <main class="designs-page">

      <section class="designs-hero">

        <div class="designs-hero-decor" aria-hidden="true">
          <span class="designs-hero-ring designs-hero-ring-one"></span>
          <span class="designs-hero-ring designs-hero-ring-two"></span>
          <span class="designs-hero-blob designs-hero-blob-one"></span>
          <span class="designs-hero-blob designs-hero-blob-two"></span>
          <span class="designs-hero-rangoli designs-hero-rangoli-one"></span>
          <span class="designs-hero-rangoli designs-hero-rangoli-two"></span>
        </div>

        <div class="container">

          <div class="designs-hero-inner">

            <span class="designs-eyebrow" data-aos="fade-down">
              <i class="bi bi-grid" aria-hidden="true"></i>
              The Collection
            </span>

            <h1 data-aos="fade-up" data-aos-delay="80">
              All <span>rangoli stencil designs</span>
            </h1>

            <p data-aos="fade-up" data-aos-delay="160">
              Filter by collection or search by name, style or material.
              Every card links to a dedicated enquiry.
            </p>

            <div class="designs-hero-chips" data-aos="fade-up" data-aos-delay="240">

              <span>
                <i class="bi bi-flower1" aria-hidden="true"></i>
                ${designs.length} designs
              </span>

              <span>
                <i class="bi bi-collection" aria-hidden="true"></i>
                ${designCollections.length - 1} collections
              </span>

              <span>
                <i class="bi bi-truck" aria-hidden="true"></i>
                PAN India delivery
              </span>

            </div>

          </div>

        </div>

      </section>

      <section class="designs-catalog" id="designs-catalog">

        <div class="container">

          <div class="designs-toolbar" data-aos="fade-up">

            <div class="designs-search">

              <i class="bi bi-search" aria-hidden="true"></i>

              <input
                type="search"
                id="designsSearch"
                class="designs-search-input"
                placeholder="Search by name, style or material..."
                aria-label="Search designs"
                autocomplete="off"
              >

              <button
                type="button"
                class="designs-search-clear"
                aria-label="Clear search"
                hidden
              >
                <i class="bi bi-x-lg" aria-hidden="true"></i>
              </button>

            </div>

            <div
              class="designs-filters"
              role="group"
              aria-label="Filter designs by collection"
            >

              ${designCollections.map((collection, index) => `
                <button
                  type="button"
                  class="designs-filter${index === 0 ? ' is-active' : ''}"
                  data-filter="${escapeAttribute(collection.id)}"
                  aria-pressed="${index === 0 ? 'true' : 'false'}"
                >
                  ${collection.label}
                </button>
              `).join('')}

              <button
                type="button"
                class="designs-filters-toggle"
                aria-expanded="false"
              >
                <span>More collections</span>
                <i class="bi bi-chevron-down" aria-hidden="true"></i>
              </button>

            </div>

          </div>

          <div class="designs-results-bar">

            <p class="designs-count" id="designsCount" aria-live="polite">
              Showing ${designs.length} of ${designs.length} designs
            </p>

            <p class="designs-results-hint">
              <i class="bi bi-mouse2" aria-hidden="true"></i>
              Click any design for sizes, colours and enquiry details.
            </p>

          </div>

          <div class="row g-4" id="designsGrid">
            ${designs.map((product, index) =>
              createDesignCard(product, index)
            ).join('')}
          </div>

          <div class="designs-empty" id="designsEmpty" hidden>

            <span class="designs-empty-icon">
              <i class="bi bi-search" aria-hidden="true"></i>
            </span>

            <h2>No designs found</h2>

            <p>
              Try another search or choose a different collection to
              see more rangoli stencils.
            </p>

            <button type="button" class="designs-empty-btn" id="designsReset">
              Reset filters
              <i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i>
            </button>

          </div>

        </div>

      </section>

    </main>
  `;
}

/* =========================================
   NOT FOUND PAGE
   ========================================= */

function createNotFoundPage() {
  return `
    <main class="design-detail-page">

      <section class="designs-not-found">

        <div class="designs-not-found-icon">
          <i class="bi bi-flower2"></i>
        </div>

        <h1>Design not found</h1>

        <p>
          The stencil you are looking for may have moved. Browse the full
          collection to find another beautiful design.
        </p>

        <div class="designs-not-found-actions">

          <a href="/designs" class="design-btn design-btn-primary">
            <i class="bi bi-grid"></i>
            Browse all designs
          </a>

          <a href="/contact.html" class="design-btn design-btn-outline">
            Enquire with us
            <i class="bi bi-arrow-right"></i>
          </a>

        </div>

      </section>

    </main>
  `;
}

/* =========================================
   PRODUCT DETAIL PAGE
   ========================================= */

export function DesignDetailPage(slug) {
  const product = getDesignBySlug(slug);

  if (!product) {
    return createNotFoundPage();
  }

  const related = getRelatedDesigns(product);

  return `
    <main class="design-detail-page">

      <section class="design-detail-hero">

        <div class="design-detail-decor" aria-hidden="true">
          <span class="design-detail-blob design-detail-blob-one"></span>
          <span class="design-detail-blob design-detail-blob-two"></span>
          <span class="design-detail-rangoli design-detail-rangoli-one"></span>
          <span class="design-detail-rangoli design-detail-rangoli-two"></span>
        </div>

        <div class="container">

          <nav class="design-detail-breadcrumb" aria-label="Breadcrumb" data-aos="fade-down">
            <a href="/">Home</a>
            <i class="bi bi-chevron-right"></i>
            <a href="/designs">Designs</a>
            <i class="bi bi-chevron-right"></i>
            <span>${product.name}</span>
          </nav>

          <div class="design-detail-grid">

            <div class="design-detail-media" data-aos="fade-right">

              <div class="design-detail-media-inner">

                ${
                  product.bestseller
                    ? `<span class="bs-badge design-detail-badge">
                         <i class="bi bi-star-fill"></i>
                         Bestseller
                       </span>`
                    : ''
                }

                <span class="design-detail-media-rangoli"></span>

                <img
                  src="${product.image}"
                  alt="${escapeAttribute(product.name)} reusable rangoli stencil"
                  class="design-detail-img"
                  width="700"
                  height="700"
                >

              </div>

              <div class="design-detail-media-note">
                <i class="bi bi-flower1"></i>
                Reusable stencil &middot; Easy to clean
              </div>

            </div>

            <div class="design-detail-info" data-aos="fade-left" data-aos-delay="100">

              <span class="design-detail-category">
                <i class="bi bi-collection"></i>
                ${product.category}
              </span>

              <h1>${product.name}</h1>

              <p class="design-detail-subtitle">
                Reusable rangoli stencil
              </p>

              <p class="design-detail-description">
                ${product.description}
              </p>

              <div class="design-detail-price-row">

                <span class="design-detail-price">
                  ${formatPrice(product.price)}
                </span>

                ${
                  product.unit
                    ? `<span class="design-detail-unit">${product.unit}</span>`
                    : ''
                }

                <span class="design-detail-tax">
                  Inclusive of all taxes
                </span>

              </div>

              <p class="design-detail-extra">Extra at actual cost</p>

              <div class="design-detail-specs">

                <div class="design-spec">
                  <span class="design-spec-icon">
                    <i class="bi bi-rulers"></i>
                  </span>
                  <div>
                    <small>Available sizes</small>
                    <strong>${product.size}</strong>
                  </div>
                </div>

                <div class="design-spec">
                  <span class="design-spec-icon">
                    <i class="bi bi-palette"></i>
                  </span>
                  <div>
                    <small>Available colours</small>
                    <strong>${product.colour}</strong>
                  </div>
                </div>

                <div class="design-spec">
                  <span class="design-spec-icon">
                    <i class="bi bi-layers"></i>
                  </span>
                  <div>
                    <small>Material</small>
                    <strong>${product.material}</strong>
                  </div>
                </div>

              </div>

              <div class="design-detail-shipping">

                <h2>
                  <i class="bi bi-truck"></i>
                  Shipping
                </h2>

                <ul>
                  <li>
                    Within Maharashtra:
                    <strong>₹80</strong>
                  </li>
                  <li>
                    Outside Maharashtra:
                    <strong>₹120–₹150</strong>
                  </li>
                </ul>

                <p>
                  Extra at actual cost. Shipping is charged separately and
                  the exact amount is confirmed before dispatch.
                </p>

              </div>

              <div class="design-detail-actions">

                <button
                  type="button"
                  class="design-btn design-btn-primary design-add-cart"
                  data-slug="${escapeAttribute(product.slug)}"
                  data-name="${escapeAttribute(product.name)}"
                  data-price="${Number(product.price)}"
                  data-size="${escapeAttribute(product.size)}"
                  data-image="${escapeAttribute(product.image)}"
                >
                  <i class="bi bi-cart3"></i>
                  <span>Add to cart</span>
                </button>

                <a href="/contact.html" class="design-btn design-btn-outline">
                  Enquire about this design
                </a>

                <a
                  href="${designWhatsAppLink(product)}"
                  class="design-btn design-btn-whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i class="bi bi-whatsapp"></i>
                  WhatsApp enquiry
                </a>

              </div>

              <div class="design-detail-trust">

                <span>
                  <i class="bi bi-patch-check-fill"></i>
                  Premium material
                </span>

                <span>
                  <i class="bi bi-arrow-repeat"></i>
                  Reusable design
                </span>

                <span>
                  <i class="bi bi-geo-alt-fill"></i>
                  Made in Nashik
                </span>

              </div>

              <p class="design-detail-visit">
                <i class="bi bi-bag-check"></i>
                Need help choosing? Call
                <a href="tel:+918530444266">085304 44266</a>
                &middot; Open daily 10 AM to 6 PM.
              </p>

            </div>

          </div>

        </div>

      </section>

      <section class="design-related" id="related-collection">

        <div class="container">

          <div class="design-related-heading" data-aos="fade-up">

            <span class="design-related-eyebrow">
              More from this collection
            </span>

            <h2>
              More <span>${product.category}</span> designs
            </h2>

            <p>
              Explore every design in this collection and find the
              perfect match for your next celebration.
            </p>

          </div>

          <div class="row g-4">
            ${related.map((item, index) =>
              createDesignCard(item, index)
            ).join('')}
          </div>

          <div class="design-related-actions">
            <a href="/designs" class="design-related-btn">
              View all designs
              <i class="bi bi-arrow-right"></i>
            </a>
          </div>

        </div>

      </section>

    </main>
  `;
}

/* =========================================
   CART BUTTON INTERACTIONS
   ========================================= */

function bindCardCartButtons(scope = document) {
  if (scope.dataset.cartReady === '1') return;

  scope.dataset.cartReady = '1';

  scope.addEventListener('click', (event) => {
    const cartButton = event.target.closest('.design-card-cart');
    const buyButton = event.target.closest('.design-buy-now');

    const button = cartButton || buyButton;

    if (!button || !scope.contains(button)) return;

    const product = {
      id: button.dataset.slug,
      slug: button.dataset.slug,
      name: button.dataset.name,
      price: Number(button.dataset.price),
      size: button.dataset.size,
      image: button.dataset.image,
      url: window.location.pathname
    };

    const isBuyNow = Boolean(buyButton);

    const added = addToCart(product, isBuyNow);

    if (!added) {
      showToast('Unable to add this product. Please try again.');
      return;
    }

    if (isBuyNow) {
      return;
    }

    const label = button.querySelector('span');
    const original = label?.textContent || 'Add to Cart';

    button.classList.add('is-added');

    if (label) {
      label.textContent = 'Added';
    }

    showToast(`${product.name} added to your cart`);

    window.clearTimeout(button._resetTimer);

    button._resetTimer = window.setTimeout(() => {
      button.classList.remove('is-added');

      if (label) {
        label.textContent = original;
      }
    }, 1800);
  });
}

/* =========================================
   DESIGNS PAGE INITIALIZATION
   ========================================= */

export function initDesignsPage() {
  const page = document.querySelector('.designs-page');

  if (!page) return;

  const searchInput = page.querySelector('#designsSearch');
  const clearButton = page.querySelector('.designs-search-clear');

  const filterButtons = Array.from(
    page.querySelectorAll('.designs-filter')
  );

  const filtersGroup = page.querySelector('.designs-filters');
  const filtersToggle = page.querySelector('.designs-filters-toggle');

  const setFiltersExpanded = (expanded) => {
    if (!filtersGroup || !filtersToggle) return;

    filtersGroup.classList.toggle('is-expanded', expanded);
    filtersToggle.setAttribute('aria-expanded', String(expanded));

    const label = filtersToggle.querySelector('span');
    const icon = filtersToggle.querySelector('i');

    if (label) {
      label.textContent = expanded
        ? 'Show less'
        : 'More collections';
    }

    if (icon) {
      icon.classList.toggle('bi-chevron-up', expanded);
      icon.classList.toggle('bi-chevron-down', !expanded);
    }
  };

  filtersToggle?.addEventListener('click', () => {
    setFiltersExpanded(
      !filtersGroup?.classList.contains('is-expanded')
    );
  });

  const cards = Array.from(
    page.querySelectorAll('.designs-card-col')
  );

  const countNode = page.querySelector('#designsCount');
  const emptyNode = page.querySelector('#designsEmpty');
  const resetButton = page.querySelector('#designsReset');

  let activeFilter = 'all';

  const searchParams = new URLSearchParams(window.location.search);

  const requestedFilter = searchParams.get('collection');
  const requestedQuery = searchParams.get('q');

  if (searchInput && requestedQuery) {
    searchInput.value = requestedQuery;
  }

  if (
    requestedFilter &&
    filterButtons.some(
      (button) => button.dataset.filter === requestedFilter
    )
  ) {
    activeFilter = requestedFilter;

    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === activeFilter;

      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    // Keep a deep-linked collection visible when only the first chips
    // are shown on small screens.
    const activeIndex = filterButtons.findIndex(
      (button) => button.dataset.filter === activeFilter
    );

    if (activeIndex >= 3) {
      setFiltersExpanded(true);
    }
  }

  const applyFilters = (reveal = false) => {
    const query = (searchInput?.value || '').trim().toLowerCase();

    let visible = 0;

    cards.forEach((card) => {
      const matchesCategory =
        activeFilter === 'all' ||
        card.dataset.category === activeFilter;

      const matchesSearch =
        !query ||
        (card.dataset.search || '').toLowerCase().includes(query);

      const shouldShow = matchesCategory && matchesSearch;

      card.hidden = !shouldShow;

      if (shouldShow) {
        visible++;

        if (reveal) {
          card.classList.add('aos-animate');
        }
      } else {
        card.classList.remove('aos-animate');
      }
    });

    if (countNode) {
      countNode.textContent =
        `Showing ${visible} of ${designs.length} designs`;
    }

    if (emptyNode) {
      emptyNode.hidden = visible !== 0;
    }

    if (clearButton) {
      clearButton.hidden = query.length === 0;
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter || 'all';

      filterButtons.forEach((item) => {
        const isActive = item === button;

        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
      });

      applyFilters(true);
    });
  });

  searchInput?.addEventListener('input', () => {
    applyFilters(true);
  });

  clearButton?.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }

    applyFilters(true);
  });

  resetButton?.addEventListener('click', () => {
    activeFilter = 'all';

    if (searchInput) {
      searchInput.value = '';
    }

    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === 'all';

      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    applyFilters(true);
  });

  bindCardCartButtons(page);

  updateCartCount();

  applyFilters();

  AOS.refreshHard();
}

/* =========================================
   DETAIL PAGE INITIALIZATION
   ========================================= */

export function initDesignDetailPage(slug) {
  const page = document.querySelector('.design-detail-page');

  if (!page) return;

  const product = getDesignBySlug(slug);

  if (product) {
    document.title =
      `${product.name} - Reusable Rangoli Stencil | Mohiniraj`;

    const metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        product.description
      );
    }
  }

  const addButton = page.querySelector('.design-add-cart');

  addButton?.addEventListener('click', () => {
    const productData = {
      id: addButton.dataset.slug,
      slug: addButton.dataset.slug,
      name: addButton.dataset.name,
      price: Number(addButton.dataset.price),
      size: addButton.dataset.size,
      image: addButton.dataset.image,
      url: window.location.pathname
    };

    const added = addToCart(productData);

    if (!added) {
      showToast('Unable to add this product. Please try again.');
      return;
    }

    const label = addButton.querySelector('span');

    addButton.classList.add('is-added');

    if (label) {
      label.textContent = 'Added to cart';
    }

    showToast(`${productData.name} added to your cart`);

    window.clearTimeout(addButton._resetTimer);

    addButton._resetTimer = window.setTimeout(() => {
      addButton.classList.remove('is-added');

      if (label) {
        label.textContent = 'Add to cart';
      }
    }, 2200);
  });

  bindCardCartButtons(page);

  updateCartCount();

  AOS.refreshHard();
}

/* =========================================
   EXPORT TOAST
   ========================================= */

export { showToast as showDesignsToast };
