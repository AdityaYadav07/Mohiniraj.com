import logo from '../../assets/logo.webp';

export function Navbar() {
  return `
    <nav class="mohiniraj-navbar navbar navbar-expand-lg">
      <div class="container">

        <!-- Brand -->
        <a class="navbar-brand mohiniraj-brand" href="/">
          <img src="${logo}" alt="Mohiniraj Logo" class="brand-logo" />

          <span class="brand-divider"></span>
          <span class="brand-title">मोहिनीराज</span>
        </a>

        <!-- Mobile Actions: Cart + Toggle -->
        <div class="mobile-navbar-actions">

          <a href="/cart.html" class="navbar-cart" aria-label="Shopping Cart">
            <i class="bi bi-bag"></i>
            <span class="navbar-cart-count">0</span>
          </a>

          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mohinirajMenu"
            aria-controls="mohinirajMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>

        </div>

        <!-- Navigation -->
        <div class="collapse navbar-collapse" id="mohinirajMenu">

          <ul class="navbar-nav mx-auto">

            <!-- Home -->
            <li class="nav-item">
              <a class="nav-link" href="/">
                <i class="bi bi-house-door"></i>
                <span>Home</span>
              </a>
            </li>

            <!-- Shop Stencils -->
            <li class="nav-item">
              <a class="nav-link" href="/designs">
                <i class="bi bi-grid"></i>
                <span>Shop Stencils</span>
              </a>
            </li>

            <!-- About Us -->
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="/#about"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i class="bi bi-info-circle"></i>
                <span>About Us</span>
              </a>

              <ul class="dropdown-menu mohiniraj-dropdown">
                <li>
                  <a class="dropdown-item" href="/our-history.html">
                    <i class="bi bi-clock-history"></i> Our History
                  </a>
                </li>

                <li>
                  <a class="dropdown-item" href="/why-mohiniraj.html">
                    <i class="bi bi-star"></i> Why Mohiniraj
                  </a>
                </li>
              </ul>
            </li>

            <!-- Blog -->
            <li class="nav-item">
              <a class="nav-link" href="/blog.html">
                <i class="bi bi-journal-text"></i>
                <span>Blog</span>
              </a>
            </li>

            <!-- Contact Us -->
            <li class="nav-item">
              <a class="nav-link" href="/contact.html">
                <i class="bi bi-telephone"></i>
                <span>Contact Us</span>
              </a>
            </li>

          </ul>

          <!-- Desktop Actions -->
          <div class="navbar-actions desktop-navbar-actions">

            <a href="/cart.html" class="navbar-cart" aria-label="Shopping Cart">
              <i class="bi bi-bag"></i>
              <span class="navbar-cart-count">0</span>
            </a>

            <a
              href="https://wa.me/91YOURNUMBER"
              target="_blank"
              rel="noopener noreferrer"
              class="whatsapp-enquiry-btn"
            >
              <i class="bi bi-whatsapp"></i>
              <span>Enquire on WhatsApp</span>
            </a>

          </div>

          <!-- Mobile WhatsApp -->
          <div class="mobile-whatsapp">
            <a
              href="https://wa.me/91YOURNUMBER"
              target="_blank"
              rel="noopener noreferrer"
              class="whatsapp-enquiry-btn"
            >
              <i class="bi bi-whatsapp"></i>
              <span>Enquire on WhatsApp</span>
            </a>
          </div>

        </div>
      </div>
    </nav>
  `;
}

export function initNavbar() {
  if (!window.matchMedia('(min-width: 992px)').matches) return;

  document
    .querySelectorAll('.mohiniraj-navbar .nav-item.dropdown')
    .forEach((item) => {
      const trigger = item.querySelector('.dropdown-toggle');
      const menu = item.querySelector('.dropdown-menu');

      if (!trigger || !menu) return;

      let closeTimer;

      const open = () => {
        window.clearTimeout(closeTimer);
        menu.classList.add('show');
        trigger.setAttribute('aria-expanded', 'true');
      };

      const close = () => {
        window.clearTimeout(closeTimer);

        closeTimer = window.setTimeout(() => {
          menu.classList.remove('show');
          trigger.setAttribute('aria-expanded', 'false');
        }, 140);
      };

      item.addEventListener('mouseenter', open);
      item.addEventListener('mouseleave', close);

      // Keyboard users get the same behaviour on focus
      item.addEventListener('focusin', open);

      item.addEventListener('focusout', (event) => {
        if (!item.contains(event.relatedTarget)) close();
      });
    });
}