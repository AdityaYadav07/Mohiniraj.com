const whatsappMessage = encodeURIComponent(
  'Hello Mohiniraj Rangoli! I would like to enquire about your acrylic and MDF rangoli stencils.'
);
const whatsappHref = `https://wa.me/918530444266?text=${whatsappMessage}`;

export function CTA() {
  return `
    <section class="mohiniraj-cta" id="cta" aria-labelledby="cta-title">

      <!-- Static rangoli decor -->
      <span class="cta-rangoli cta-rangoli-left" aria-hidden="true"></span>
      <span class="cta-rangoli cta-rangoli-right" aria-hidden="true"></span>
      <span class="cta-ring cta-ring-one" aria-hidden="true"></span>
      <span class="cta-ring cta-ring-two" aria-hidden="true"></span>

      <!-- Blob drops from top to bottom when the section is in view -->
      <span class="cta-blob" aria-hidden="true"></span>

      <div class="container">
        <div class="cta-inner" data-aos="fade-up">

          <span class="cta-eyebrow">
            <i class="bi bi-stars" aria-hidden="true"></i>
            Ready to Decorate?
          </span>

          <h2 class="cta-title" id="cta-title">
            Transform Your Home with
            <span>Stunning Rangoli Stencils</span>
          </h2>

          <p class="cta-text">
            Bring festive charm home with our newest acrylic and MDF rangoli
            stencils &mdash; reusable, easy to use, and crafted for clean,
            beautiful patterns every time. Fast delivery across Nashik, Pune,
            and PAN India.
          </p>

          <div class="cta-actions">
            <a href="/designs" class="cta-btn cta-btn-primary">
              Shop All Stencils Now
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </a>

            <a
              href="${whatsappHref}"
              class="cta-btn cta-btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i class="bi bi-whatsapp" aria-hidden="true"></i>
              Enquire on WhatsApp
            </a>
          </div>

          <div class="cta-trust">
            <span><i class="bi bi-check-circle-fill" aria-hidden="true"></i> Reusable &amp; Durable</span>
            <span><i class="bi bi-truck" aria-hidden="true"></i> PAN India Delivery</span>
            <span><i class="bi bi-geo-alt-fill" aria-hidden="true"></i> Made in Nashik</span>
          </div>

        </div>
      </div>
    </section>
  `;
}

export function initCTA() {
  const section = document.querySelector('.mohiniraj-cta');
  if (!section || section.dataset.ctaInit === '1') return;
  section.dataset.ctaInit = '1';

  const update = () => {
    const rect = section.getBoundingClientRect();
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    const inView = rect.bottom > 0 && rect.top < viewport;
    if (inView) section.classList.add('is-inview');
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update, { once: true });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) section.classList.add('is-inview');
        });
      },
      { threshold: 0 }
    );
    observer.observe(section);
  }

  [150, 400, 900, 1600].forEach((ms) => window.setTimeout(update, ms));
}
