
const WISHLIST_KEY = "mohiniraj:wishlist";

// =========================================
// GET WISHLIST
// =========================================

export function getWishlist() {
  try {
    const wishlist = JSON.parse(
      localStorage.getItem(WISHLIST_KEY) || "[]"
    );

    if (!Array.isArray(wishlist)) return [];

    return wishlist.map((item) => ({
      ...item,
      id: String(item.id || item.slug || ""),
      slug: String(item.slug || item.id || ""),
      name: String(item.name || ""),
      price: Number(item.price) || 0,
      image: item.image || "",
      url: item.url || ""
    })).filter((item) => item.id);

  } catch (error) {
    console.error("Wishlist read error:", error);
    return [];
  }
}

// =========================================
// SAVE WISHLIST
// =========================================

function saveWishlist(wishlist) {
  try {
    localStorage.setItem(
      WISHLIST_KEY,
      JSON.stringify(wishlist)
    );
  } catch (error) {
    console.error("Wishlist save error:", error);
    return false;
  }

  window.dispatchEvent(
    new CustomEvent("wishlistUpdated", {
      detail: wishlist
    })
  );

  updateWishlistCount();

  return true;
}

// =========================================
// CHECK PRODUCT IN WISHLIST
// =========================================

export function isWishlisted(id) {
  return getWishlist().some(
    (item) => item.id === String(id)
  );
}

// =========================================
// ADD TO WISHLIST
// =========================================

export function addToWishlist(product) {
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
    console.error("Invalid wishlist product:", product);
    return false;
  }

  const wishlist = getWishlist();

  const existing = wishlist.some(
    (item) => item.id === id
  );

  if (existing) return false;

  wishlist.push({
    id,
    slug: id,
    name,
    price,
    image: product.image || "",
    url: product.url || window.location.pathname
  });

  return saveWishlist(wishlist);
}

// =========================================
// REMOVE FROM WISHLIST
// =========================================

export function removeFromWishlist(id) {
  const wishlist = getWishlist();

  const updatedWishlist = wishlist.filter(
    (item) => item.id !== String(id)
  );

  if (updatedWishlist.length === wishlist.length) {
    return false;
  }

  return saveWishlist(updatedWishlist);
}

// =========================================
// TOGGLE WISHLIST
// =========================================

export function toggleWishlist(product) {
  const id = String(
    product.id || product.slug || ""
  );

  if (!id) return false;

  if (isWishlisted(id)) {
    removeFromWishlist(id);
    return false;
  }

  return addToWishlist(product);
}

// =========================================
// CLEAR WISHLIST
// =========================================

export function clearWishlist() {
  return saveWishlist([]);
}

// =========================================
// WISHLIST COUNT
// =========================================

export function getWishlistCount() {
  return getWishlist().length;
}

// =========================================
// UPDATE NAVBAR WISHLIST BADGE
// =========================================

export function updateWishlistCount() {
  const count = getWishlistCount();

  document
    .querySelectorAll(".navbar-wishlist-count")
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
// UPDATE HEART BUTTON UI
// =========================================

function updateWishlistButtons() {
  const wishlist = getWishlist();

  document
    .querySelectorAll("[data-add-to-wishlist], [data-wishlist-toggle]")
    .forEach((button) => {
      const id = String(
        button.dataset.id || button.dataset.slug || ""
      );

      const active = wishlist.some(
        (item) => item.id === id
      );

      button.classList.toggle("active", active);
      button.classList.toggle("is-active", active);
      button.classList.toggle("is-wishlisted", active);

      button.setAttribute(
        "aria-pressed",
        String(active)
      );

      button.setAttribute(
        "title",
        active ? "Remove from wishlist" : "Add to wishlist"
      );

      button.setAttribute(
        "data-tooltip",
        active ? "Remove from wishlist" : "Add to wishlist"
      );

      const icon = button.querySelector("i");

      if (icon) {
        icon.classList.toggle("bi-heart", !active);
        icon.classList.toggle("bi-heart-fill", active);
      }

      button.setAttribute(
        "aria-label",
        active ? "Remove from Wishlist" : "Add to Wishlist"
      );
    });
}

// =========================================
// INITIALIZE WISHLIST BUTTONS
// =========================================

export function initWishlistButtons() {
  if (
    document.documentElement.dataset.wishlistButtonsReady === "1"
  ) {
    updateWishlistCount();
    updateWishlistButtons();
    return;
  }

  document.documentElement.dataset.wishlistButtonsReady = "1";

  document.addEventListener("click", (event) => {
    const button = event.target.closest(
      "[data-add-to-wishlist], [data-wishlist-toggle]"
    );

    if (!button) return;

    event.preventDefault();

    const product = {
      id: button.dataset.id || button.dataset.slug,
      slug: button.dataset.slug,
      name: button.dataset.name,
      price: Number(button.dataset.price),
      image: button.dataset.image,
      url: button.dataset.url || window.location.pathname
    };

    toggleWishlist(product);

    updateWishlistButtons();
  });

  window.addEventListener("wishlistUpdated", () => {
    updateWishlistButtons();
  });

  updateWishlistCount();
  updateWishlistButtons();
}

// =========================================
// CROSS-TAB STORAGE LISTENER
// =========================================

window.addEventListener("storage", (event) => {
  if (event.key === WISHLIST_KEY) {
    updateWishlistCount();
    updateWishlistButtons();
  }
});
