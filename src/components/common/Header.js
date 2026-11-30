
const trendingDesigns = [
  {
    name: 'Alpana Set',
    link: '/designs/alpana-set'
  },
  {
    name: 'Border Patti (A 1)',
    link: '/designs/border-patti-a-1'
  },
  {
    name: 'Kolam Set of 12',
    link: '/designs/kolam-set-of-12'
  },
  {
    name: 'Saraswati',
    link: '/designs/saraswati'
  },
  {
    name: 'Sanskar Bharti Set of 12',
    link: '/designs/sanskar-bharti-set-of-12'
  },
  {
    name: 'Padmaja Set of 12',
    link: '/designs/padmaja-set-of-12'
  }
];

let currentDesign = 0;
let trendingInterval;

export function Header() {
  return `
    <header class="trending-header">
      <div class="container-fluid px-lg-5">
        <div class="trending-header-inner">

          <!-- Trending Label -->
          <div class="trending-label">
            <i class="bi bi-fire"></i>
            <span>Trending Now</span>
          </div>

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

export function initHeader() {
  const link = document.querySelector('#trendingDesignLink');

  if (!link) return;

  clearInterval(trendingInterval);

  trendingInterval = setInterval(() => {
    currentDesign = (currentDesign + 1) % trendingDesigns.length;

    link.classList.add('changing');

    setTimeout(() => {
      link.href = trendingDesigns[currentDesign].link;

      link.querySelector('span').textContent =
        trendingDesigns[currentDesign].name;

      link.classList.remove('changing');
    }, 250);

  }, 2500);
}
