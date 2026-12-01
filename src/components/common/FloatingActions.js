const callHref = 'tel:+918530444266';

const whatsappMessage = encodeURIComponent(
  'Hello Mohiniraj Rangoli! I would like to enquire about your rangoli stencils.'
);
const whatsappHref = `https://wa.me/918530444266?text=${whatsappMessage}`;

/**
 * Floating quick-contact buttons (WhatsApp, Call) and back-to-top.
 * Rendered globally from main.js, so every page that loads main.js
 * automatically gets working buttons.
 */
export function FloatingActions() {
  return `
    <div class="mohiniraj-fab" role="complementary" aria-label="Quick contact and navigation">

      <div class="mohiniraj-fab-group">
        <a
          href="${whatsappHref}"
          class="fab-btn fab-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Mohiniraj Rangoli on WhatsApp"
        >
          <i class="bi bi-whatsapp" aria-hidden="true"></i>
          <span class="fab-label">Chat on WhatsApp</span>
        </a>

        <a
          href="${callHref}"
          class="fab-btn fab-call"
          aria-label="Call Mohiniraj Rangoli"
        >
          <i class="bi bi-telephone" aria-hidden="true"></i>
          <span class="fab-label">Call 085304 44266</span>
        </a>
      </div>

      <button
        type="button"
        class="fab-btn fab-top"
        aria-label="Back to top"
        title="Back to top"
      >
        <i class="bi bi-arrow-up" aria-hidden="true"></i>
        <span class="fab-label">Back to top</span>
      </button>

    </div>
  `;
}

export function initFloatingActions() {
  const topButton = document.querySelector('.fab-top');
  if (!topButton) return;

  const toggleTopButton = () => {
    topButton.classList.toggle('is-visible', window.scrollY > 420);
  };

  toggleTopButton();
  window.addEventListener('scroll', toggleTopButton, { passive: true });

  topButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth'
    });
  });
}
