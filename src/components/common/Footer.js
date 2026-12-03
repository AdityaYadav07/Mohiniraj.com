
import logo from '../../assets/logo.webp';

const exploreLinks = [
  { name: 'Home', link: '/' },
  { name: 'Shop Stencils', link: '/designs' },
  { name: 'About Us', link: '/our-history.html' },
  { name: 'Blog', link: '/blog.html' },
  { name: 'Contact Us', link: '/contact.html' }
];

const collectionLinks = [
  { name: 'Sanskar Bharti Stencils', link: '/designs?collection=sanskar-bharti' },
  { name: 'South Indian Kolam', link: '/designs?collection=south-indian-kolam' },
  { name: 'Padmja Collection', link: '/designs?collection=padmja' },
  { name: 'Symbolic Patterns', link: '/designs?collection=symbolic-patterns' },
  { name: 'All Designs', link: '/designs' }
];

const directionsLink =
  'https://www.google.com/maps/search/?api=1&query=Mohiniraj+Rangoli%2C+Ambad+-+Uttam+Nagar+Rd%2C+Saigram+Nagar%2C+Jai+Hind+Colony%2C+Mahajan+Nagar%2C+Nashik%2C+Maharashtra+422010';

export function Footer() {
  return `
    <footer class="mohiniraj-footer" id="footer">

      <!-- Corner rangoli blobs -->
      <span class="footer-blob footer-blob-left" aria-hidden="true">
        <span class="footer-blob-glow"></span>
        <span class="footer-blob-rangoli"></span>
      </span>

      <span class="footer-blob footer-blob-right" aria-hidden="true">
        <span class="footer-blob-glow"></span>
        <span class="footer-blob-rangoli"></span>
      </span>

      <div class="container footer-inner">

        <!-- Brand showcase -->
        <div class="footer-top">

          <a class="footer-brand-link" href="/" aria-label="Mohiniraj Rangoli home">

            <span class="footer-logo-mark">
              <span class="footer-logo-halo" aria-hidden="true"></span>
              <span class="footer-logo-ring" aria-hidden="true"></span>

              <img
                src="${logo}"
                alt="Mohiniraj Rangoli logo"
                class="footer-logo"
                width="66"
                height="66"
                loading="lazy"
              />
            </span>

            <span class="footer-brand-text">

              <span class="footer-brand-eyebrow">
                <i class="bi bi-geo-alt"></i>
                Manufacturer &middot; Nashik
              </span>

              <span class="footer-brand-title">मोहिनीराज</span>

              <span class="footer-brand-sub">
                Polymer &middot; Acrylic &middot; MDF Rangoli Stencils
              </span>

            </span>
          </a>

          <div class="footer-callouts">

            <a href="tel:+918530444266" class="footer-callout">
              <span class="footer-callout-icon">
                <i class="bi bi-telephone"></i>
              </span>

              <span class="footer-callout-body">
                <small>Call Us</small>
                <strong>085304 44266</strong>
              </span>
            </a>

            <a href="mailto:mohinirajrangoli@gmail.com" class="footer-callout">
              <span class="footer-callout-icon">
                <i class="bi bi-envelope"></i>
              </span>

              <span class="footer-callout-body">
                <small>Email Us</small>
                <strong>mohinirajrangoli@gmail.com</strong>
              </span>
            </a>

          </div>
        </div>

        <!-- Main footer grid -->
        <div class="footer-grid">

          <!-- About -->
          <div class="footer-brand-about">

            <p class="footer-about">
              A premier manufacturer of high-quality polymer, acrylic, and MDF
              rangoli stencils &mdash; keeping traditional Indian floor art
              effortless and accessible.
            </p>

            <!-- Social Media Icons -->
            <div class="footer-socials">

              <!-- WhatsApp -->
              <a
                href="https://wa.me/918530444266"
                class="footer-social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Mohiniraj Rangoli on WhatsApp"
                title="WhatsApp"
              >
                <i class="bi bi-whatsapp"></i>
              </a>

              <!-- Instagram -->
              <a
                href="https://www.instagram.com/YOUR_INSTAGRAM_USERNAME/"
                class="footer-social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Mohiniraj Rangoli on Instagram"
                title="Instagram"
              >
                <i class="bi bi-instagram"></i>
              </a>

              <!-- Facebook -->
              <a
                href="https://www.facebook.com/YOUR_FACEBOOK_PAGE/"
                class="footer-social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Mohiniraj Rangoli on Facebook"
                title="Facebook"
              >
                <i class="bi bi-facebook"></i>
              </a>

              <!-- Call -->
              <a
                href="tel:+918530444266"
                class="footer-social"
                aria-label="Call Mohiniraj Rangoli"
                title="Call Us"
              >
                <i class="bi bi-telephone"></i>
              </a>

              <!-- Email -->
              <a
                href="mailto:mohinirajrangoli@gmail.com"
                class="footer-social"
                aria-label="Email Mohiniraj Rangoli"
                title="Email Us"
              >
                <i class="bi bi-envelope"></i>
              </a>

            </div>
          </div>

          <!-- Explore -->
          <nav class="footer-col" aria-labelledby="footer-explore-title">

            <h3 class="footer-col-title" id="footer-explore-title">
              Explore
            </h3>

            <ul class="footer-links">
              ${exploreLinks
                .map(
                  (item) => `
                <li>
                  <a href="${item.link}" class="footer-link">
                    ${item.name}
                    <i class="bi bi-arrow-up-right"></i>
                  </a>
                </li>`
                )
                .join('')}
            </ul>

          </nav>

          <!-- Collections -->
          <nav class="footer-col" aria-labelledby="footer-collections-title">

            <h3 class="footer-col-title" id="footer-collections-title">
              Collections
            </h3>

            <ul class="footer-links">
              ${collectionLinks
                .map(
                  (item) => `
                <li>
                  <a href="${item.link}" class="footer-link">
                    ${item.name}
                    <i class="bi bi-arrow-up-right"></i>
                  </a>
                </li>`
                )
                .join('')}
            </ul>

          </nav>

          <!-- Visit -->
          <div class="footer-col footer-contact" id="contact">

            <h3 class="footer-col-title">Visit Our Studio</h3>

            <div class="footer-contact-item">

              <span class="footer-contact-icon">
                <i class="bi bi-geo-alt"></i>
              </span>

              <div class="footer-contact-body">

                <span class="footer-contact-label">Our Address</span>

                <p class="footer-contact-value">
                  No. 81/82, 81, Ambad - Uttam Nagar Rd, Saigram Nagar,<br />
                  Jai Hind Colony, Mahajan Nagar,<br />
                  Nashik, Maharashtra 422010
                </p>

              </div>
            </div>

            <a
              href="${directionsLink}"
              class="footer-directions"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions
              <i class="bi bi-arrow-up-right"></i>
            </a>

            <div class="footer-hours">
              <span class="footer-hours-dot" aria-hidden="true"></span>
              <span>Open Daily &middot; 10:00 AM to 06:00 PM</span>
            </div>

          </div>

        </div>
      </div>

      <!-- Bottom bar -->
      <div class="footer-bottom">

        <div class="container footer-bottom-inner">

          <p class="footer-copy">
            &copy; 2026 Mohiniraj Rangoli. All Rights Reserved.
          </p>

          <p class="footer-handcrafted">
            Proudly Handcrafted in Nashik
            <span class="footer-flag" aria-hidden="true">🚩</span>
          </p>

          <p class="footer-credit">
            Design by
            <a
              href="https://blendigitals.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Blendigitals.com
            </a>
          </p>

        </div>
      </div>

    </footer>
  `;
}
