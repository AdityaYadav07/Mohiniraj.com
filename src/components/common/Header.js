
const trendingDesigns = [
  {
    name: 'Alpana Set',
    link: '/pages/designs/alpana-set.html'
  },
  {
    name: 'Border Patti (A 1)',
    link: '/pages/designs/border-patti-a-1.html'
  },
  {
    name: 'Kolam Set of 12',
    link: '/pages/designs/kolam-set-of-12.html'
  },
  {
    name: 'Saraswati',
    link: '/pages/designs/saraswati.html'
  },
  {
    name: 'Sanskar Bharti Set of 12',
    link: '/pages/designs/sanskar-bharti-set-of-12.html'
  },
  {
    name: 'Padmaja Set of 12',
    link: '/pages/designs/padmaja-set-of-12.html'
  }
];

let currentDesign = 0;
let trendingInterval = null;
let trendingTimeout = null;

export function Header() {
  return `
    <header class="trending-header">

      <div class="container-fluid px-lg-5">

        <div class="trending-header-inner">

          <!-- Trending Label -->
          <a href="/#bestsellers" class="trending-label">
            <i class="bi bi-fire"></i>
            <span>Trending Now</span>
          </a>

          <!-- Trending Designs Slider -->
          <div class="trending-slider" aria-live="polite">

            <a
              href="${trendingDesigns[0].link}"
              class="trending-link"
              id="trendingDesignLink"
            >
              <i class="bi bi-stars"></i>
              <span>${trendingDesigns[0].name}</span>
            </a>

          </div>

          <!-- View Collections -->
          <div class="trending-collections">

            <a href="/designs">
              <i class="bi bi-grid"></i>
              <span>View Collections</span>
              <i class="bi bi-arrow-up-right"></i>
            </a>

          </div>

        </div>

      </div>

    </header>
  `;
}

/* =========================================
   FIXED HEADER + NAVBAR LAYOUT
   Keeps both bars pinned to the top and adds
   a matching body offset so content never hides.
========================================= */

export function initFixedHeaderLayout() {

  const header = document.querySelector('.trending-header');
  const navbar = document.querySelector('.mohiniraj-navbar');

  if (!header || !navbar) return;

  const root = document.documentElement;

  let navbarBaseHeight = 0;
  let frame = null;

  const measure = () => {

    const headerHeight = Math.round(
      header.getBoundingClientRect().height
    );

    const collapse = navbar.querySelector('.navbar-collapse');
    const menuOpen = Boolean(
      collapse &&
      (
        collapse.classList.contains('show') ||
        collapse.classList.contains('collapsing')
      )
    );

    // When the mobile menu is open the navbar grows to fit the links.
    // Keep using the collapsed height for the page offset.
    if (!menuOpen) {

      navbarBaseHeight = Math.round(
        navbar.getBoundingClientRect().height
      );

    }

    if (!navbarBaseHeight) {

      navbarBaseHeight = Math.round(
        navbar.getBoundingClientRect().height
      );

    }

    root.style.setProperty(
      '--trending-header-height',
      `${headerHeight}px`
    );

    root.style.setProperty(
      '--site-header-height',
      `${headerHeight + navbarBaseHeight}px`
    );

  };

  const scheduleMeasure = () => {

    if (frame !== null) return;

    frame = window.requestAnimationFrame(() => {

      frame = null;

      measure();

    });

  };

  measure();

  window.addEventListener('resize', scheduleMeasure);

  const collapse = navbar.querySelector('.navbar-collapse');

  if (collapse) {

    collapse.addEventListener('shown.bs.collapse', scheduleMeasure);
    collapse.addEventListener('hidden.bs.collapse', scheduleMeasure);

  }

  if (document.fonts?.ready) {

    document.fonts.ready
      .then(scheduleMeasure)
      .catch(() => {});

  }

  if ('ResizeObserver' in window) {

    new ResizeObserver(scheduleMeasure).observe(navbar);

  }

}

export function initHeader() {

  const link = document.querySelector('#trendingDesignLink');

  if (!link) return;

  // Clear previous timers
  if (trendingInterval !== null) {
    clearInterval(trendingInterval);
    trendingInterval = null;
  }

  if (trendingTimeout !== null) {
    clearTimeout(trendingTimeout);
    trendingTimeout = null;
  }

  const updateTrendingDesign = () => {

    currentDesign = (currentDesign + 1) % trendingDesigns.length;

    link.classList.add('changing');

    trendingTimeout = setTimeout(() => {

      // Check that element still exists
      if (!document.body.contains(link)) return;

      const design = trendingDesigns[currentDesign];

      link.href = design.link;

      const nameElement = link.querySelector('span');

      if (nameElement) {
        nameElement.textContent = design.name;
      }

      link.classList.remove('changing');

      trendingTimeout = null;

    }, 250);

  };

  // Start slider
  trendingInterval = setInterval(updateTrendingDesign, 2500);

}
