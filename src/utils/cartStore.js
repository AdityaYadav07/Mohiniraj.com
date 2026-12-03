
const CART_KEY = "mohiniraj:cart";
const OLD_CART_KEY = "mohiniraj_cart";

// =========================================
// GET CART
// =========================================

export function getCart() {
  try {
    let cart = JSON.parse(
      localStorage.getItem(CART_KEY) || "null"
    );

    // Migrate old cart data if new cart is empty
    if (!Array.isArray(cart)) {
      const oldCart = JSON.parse(
        localStorage.getItem(OLD_CART_KEY) || "[]"
      );

      cart = Array.isArray(oldCart) ? oldCart : [];

      localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
      );
    }

    // Normalize product IDs and quantities
    return cart.map((item) => ({
      ...item,
      id: String(item.id || item.slug || ""),
      slug: String(item.slug || item.id || ""),
      name: String(item.name || ""),
      price: Number(item.price) || 0,
      quantity: Math.max(1, Number(item.quantity) || 1),
      image: item.image || "",
      size: item.size || ""
    }));

  } catch (error) {
    console.error("Cart read error:", error);
    return [];
  }
}

// =========================================
// SAVE CART
// =========================================

function saveCart(cart) {
  try {
    localStorage.setItem(
      CART_KEY,
      JSON.stringify(cart)
    );
  } catch (error) {
    console.error("Cart save error:", error);
  }

  window.dispatchEvent(
    new CustomEvent("cartUpdated", {
      detail: cart
    })
  );

  updateCartCount();
}

// =========================================
// ADD TO CART
// =========================================

export function addToCart(product, redirect = false) {
  const id = String(
    product.id || product.slug || ""
  );

  const name = String(product.name || "").trim();
  const price = Number(product.price);

  if (
    !id ||
    !name ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    console.error("Invalid product:", product);
    return false;
  }

  const cart = getCart();

  const existing = cart.find(
    (item) =>
      String(item.id || item.slug) === id
  );

  if (existing) {
    existing.quantity =
      (Number(existing.quantity) || 1) + 1;
  } else {
    cart.push({
      id,
      slug: id,
      name,
      price,
      image: product.image || "",
      size: product.size || "",
      url: product.url || window.location.pathname,
      quantity: 1
    });
  }

  saveCart(cart);

  // Redirect only for Buy Now
  if (redirect) {
    window.location.href = "/cart.html";
  }

  return true;
}

// =========================================
// UPDATE QUANTITY
// =========================================

export function updateQuantity(id, change) {
  const cart = getCart();

  const updatedCart = cart.map((item) => {
    const itemId = String(item.id || item.slug);

    if (itemId === String(id)) {
      item.quantity = Math.max(
        1,
        (Number(item.quantity) || 1) + Number(change)
      );
    }

    return item;
  });

  saveCart(updatedCart);
}

// =========================================
// REMOVE PRODUCT
// =========================================

export function removeFromCart(id) {
  const cart = getCart().filter(
    (item) =>
      String(item.id || item.slug) !== String(id)
  );

  saveCart(cart);
}

// =========================================
// CLEAR CART
// =========================================

export function clearCart() {
  saveCart([]);
}

// =========================================
// CART TOTAL
// =========================================

export function getCartTotal() {
  return getCart().reduce(
    (total, item) =>
      total +
      Number(item.price) *
      (Number(item.quantity) || 1),
    0
  );
}

// =========================================
// CART COUNT
// =========================================

export function getCartCount() {
  return getCart().reduce(
    (total, item) =>
      total + (Number(item.quantity) || 1),
    0
  );
}

// =========================================
// UPDATE NAVBAR CART BADGE
// =========================================

export function updateCartCount() {
  const count = getCartCount();

  document
    .querySelectorAll(".navbar-cart-count")
    .forEach((element) => {
      element.textContent = String(count);

      element.style.display =
        count > 0 ? "flex" : "none";

      element.classList.toggle(
        "has-items",
        count > 0
      );
    });
}

// =========================================
// INITIALIZE CART BUTTONS
// =========================================

export function initCartButtons() {
  if (
    document.documentElement.dataset.cartButtonsReady === "1"
  ) {
    updateCartCount();
    return;
  }

  document.documentElement.dataset.cartButtonsReady = "1";

  document.addEventListener("click", (event) => {
    const button = event.target.closest(
      "[data-add-to-cart], [data-buy-now]"
    );

    if (!button) return;

    event.preventDefault();

    const product = {
      id: button.dataset.id || button.dataset.slug,
      slug: button.dataset.slug,
      name: button.dataset.name,
      price: Number(button.dataset.price),
      image: button.dataset.image,
      size: button.dataset.size,
      url: button.dataset.url || window.location.pathname
    };

    const isBuyNow =
      button.hasAttribute("data-buy-now");

    addToCart(product, isBuyNow);
  });

  updateCartCount();
}

// =========================================
// CART STORAGE LISTENER
// =========================================

window.addEventListener("storage", (event) => {
  if (event.key === CART_KEY) {
    updateCartCount();
  }
});
