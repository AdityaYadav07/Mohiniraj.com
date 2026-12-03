const stats = [
  {
    number: '4',
    label: 'Design Categories',
    text: 'Explore beautiful traditional art collections.'
  },
  {
    number: '100',
    label: 'Creative Designs',
    text: 'Beautiful patterns for every special occasion.'
  },
  {
    number: '10',
    label: 'Years of Tradition & Creativity',
    text: 'Inspired by Indian culture, created with creativity and attention to detail.'
  }
];

const milestones = [
  {
    icon: 'bi-flower1',
    title: 'The Beginning',
    text: 'What started as a family passion for traditional rangoli became a mission: make beautiful festive art simpler for every home.'
  },
  {
    icon: 'bi-grid-3x3-gap',
    title: 'A New Canvas',
    text: 'We translated delicate motifs into reusable acrylic and MDF stencils, so clean lines no longer needed years of practice.'
  },
  {
    icon: 'bi-geo-alt',
    title: 'Crafted in Nashik',
    text: 'Every design is developed and finished in our Nashik studio with attention to detail, durability, and Indian tradition.'
  },
  {
    icon: 'bi-truck',
    title: 'Celebrated Across India',
    text: 'Today our stencils travel from Nashik to homes in Pune, Mumbai, and across PAN India — for festivals and everyday creativity.'
  }
];

export function OurHistoryPage() {
  return `
    <main class="our-history-page">

      <!-- Hero -->
      <section class="oh-hero" aria-labelledby="oh-title">
        <span class="oh-hero-blob oh-hero-blob-one" aria-hidden="true"></span>
        <span class="oh-hero-blob oh-hero-blob-two" aria-hidden="true"></span>
        <span class="oh-hero-rangoli oh-hero-rangoli-left" aria-hidden="true"></span>
        <span class="oh-hero-rangoli oh-hero-rangoli-right" aria-hidden="true"></span>

        <div class="container">

          <nav class="oh-breadcrumb" aria-label="Breadcrumb" data-aos="fade-down">
            <a href="/">Home</a>
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
            <a href="/#about">About Us</a>
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
            <span aria-current="page">Our History</span>
          </nav>

          <div class="oh-hero-grid">

            <div class="oh-hero-copy" data-aos="fade-right">
              <span class="oh-eyebrow">
                <i class="bi bi-clock-history" aria-hidden="true"></i>
                Our History
              </span>

              <h1 class="oh-title" id="oh-title">
                Bringing Tradition
                <span>Into Every</span>
                Beautiful Design.
              </h1>

              <p>
                Welcome to Mohiniraj, where traditional Indian art meets
                creativity and simplicity. We bring you thoughtfully designed
                rangoli stencils that help you create beautiful patterns
                effortlessly.
              </p>

              <p>
                From traditional motifs to modern designs, our collection
                celebrates the beauty of Indian culture and makes every
                celebration more special.
              </p>

              <div class="oh-hero-actions">
                <a href="/designs" class="oh-btn oh-btn-primary">
                  Explore Stencils
                  <i class="bi bi-arrow-right" aria-hidden="true"></i>
                </a>
                <a href="/contact.html" class="oh-btn oh-btn-outline">
                  Visit Our Studio
                  <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
                </a>
              </div>
            </div>

            <div class="oh-hero-visual" data-aos="zoom-in" data-aos-delay="150">
              <div class="oh-medallion">
                <span class="oh-medallion-ring" aria-hidden="true"></span>
                <span class="oh-medallion-rangoli" aria-hidden="true"></span>
                <span class="oh-medallion-letter" aria-hidden="true">म</span>
              </div>

              <div class="oh-hero-badge">
                <span class="oh-badge-number">10+</span>
                <span class="oh-badge-text">Years of Tradition<br />&amp; Creativity</span>
              </div>
            </div>

          </div>

          <div class="oh-trust-strip" data-aos="fade-up" data-aos-delay="260">
            <span>
              <i class="bi bi-hand-thumbs-up" aria-hidden="true"></i>
              Handcrafted in Nashik
            </span>
            <span>
              <i class="bi bi-arrow-repeat" aria-hidden="true"></i>
              Reusable Stencils
            </span>
            <span>
              <i class="bi bi-truck" aria-hidden="true"></i>
              PAN India Delivery
            </span>
          </div>
        </div>
      </section>

      <!-- Stats -->
      <section class="oh-stats-section" aria-label="Mohiniraj at a glance">
        <div class="container">
          <div class="row g-4">

            ${stats
              .map(
                (stat, i) => `
              <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="${100 + i * 120}">
                <article class="oh-stat-card">
                  <span class="oh-stat-blob" aria-hidden="true"></span>
                  <span class="oh-stat-rangoli" aria-hidden="true"></span>

                  <div class="oh-stat-number">
                    <span class="oh-counter" data-target="${stat.number}">${stat.number}</span><span class="oh-plus">+</span>
                  </div>

                  <h2 class="oh-stat-title">${stat.label}</h2>
                  <p class="oh-stat-text">${stat.text}</p>

                  <span class="oh-stat-arrow" aria-hidden="true">
                    <i class="bi bi-arrow-up-right"></i>
                  </span>
                </article>
              </div>`
              )
              .join('')}

          </div>
        </div>
      </section>

      <!-- Story / milestones -->
      <section class="oh-story-section" id="our-story" aria-labelledby="oh-story-title">
        <span class="oh-story-blob oh-story-blob-one" aria-hidden="true"></span>
        <span class="oh-story-blob oh-story-blob-two" aria-hidden="true"></span>
        <span class="oh-story-blob oh-story-blob-three" aria-hidden="true"></span>

        <div class="container">

          <div class="oh-section-head" data-aos="fade-up">
            <span class="oh-eyebrow">
              <i class="bi bi-stars" aria-hidden="true"></i>
              A Journey Rooted in Art
            </span>
            <h2 class="oh-section-title" id="oh-story-title">
              From a Family Tradition to
              <span>Every Festive Home</span>
            </h2>
            <p>
              Mohiniraj grew from a love for the patterns, colours, and
              stories that fill Indian celebrations. Every stencil we create
              carries that same spirit — traditional at heart, simple to use,
              and made to last.
            </p>
          </div>

          <div class="oh-milestone-grid">
            ${milestones
              .map(
                (item, i) => `
              <article class="oh-milestone-card" data-aos="fade-up" data-aos-delay="${100 + i * 110}">
                <span class="oh-milestone-blob" aria-hidden="true"></span>
                <span class="oh-milestone-rangoli" aria-hidden="true"></span>

                <span class="oh-milestone-icon" aria-hidden="true">
                  <i class="bi ${item.icon}"></i>
                </span>

                <h3>${item.title}</h3>
                <p>${item.text}</p>

                <span class="oh-milestone-arrow" aria-hidden="true">
                  <i class="bi bi-arrow-up-right"></i>
                </span>
              </article>`
              )
              .join('')}
          </div>

        </div>
      </section>

      <!-- Page navigation -->
      <section class="oh-navigation-section" aria-labelledby="oh-nav-title">
        <div class="container">
          <div class="oh-nav-panel" data-aos="fade-up">

            <span class="oh-nav-blob" aria-hidden="true"></span>

            <div class="oh-nav-copy">
              <span class="oh-eyebrow oh-eyebrow-light">
                <i class="bi bi-compass" aria-hidden="true"></i>
                Keep Exploring
              </span>
              <h2 id="oh-nav-title">Continue Your Mohiniraj Journey</h2>
              <p>
                Browse our latest rangoli stencil collections or talk to our
                Nashik studio about the perfect design for your celebration.
              </p>
            </div>

            <div class="oh-nav-actions">
              <a href="/designs" class="oh-btn oh-btn-light">
                <i class="bi bi-grid" aria-hidden="true"></i>
                Shop Stencils
              </a>
              <a href="/contact.html" class="oh-btn oh-btn-light-outline">
                <i class="bi bi-telephone" aria-hidden="true"></i>
                Contact Us
              </a>
            </div>

          </div>
        </div>
      </section>

    </main>
  `;
}

export function initOurHistoryPage() {
  const page = document.querySelector('.our-history-page');
  if (!page) return;

  const counters = page.querySelectorAll('.oh-counter');
  if (!counters.length) return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const animateCounter = (counter) => {
    if (counter.dataset.counted === '1') return;
    counter.dataset.counted = '1';

    const target = Number(counter.dataset.target);
    if (!Number.isFinite(target)) return;

    if (prefersReducedMotion) {
      counter.textContent = String(target);
      return;
    }

    const duration = 1800;
    const startedAt = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = String(Math.round(target * eased));

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        counter.textContent = String(target);
      }
    };

    requestAnimationFrame(tick);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((counter) => observer.observe(counter));
}
