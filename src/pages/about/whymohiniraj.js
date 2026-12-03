const benefits = [
  {
    icon: 'bi-layers',
    title: 'Premium, Long-Lasting Materials',
    text: 'Our stencils are made from sturdy acrylic, high-grade MDF, and flexible polymer. They hold their shape beautifully and stay ready for festival after festival.'
  },
  {
    icon: 'bi-flower2',
    title: 'Authentic Cultural Patterns',
    text: 'From Sanskar Bharti borders to traditional Kolam motifs, every design is rooted in India’s living rangoli heritage and made to feel beautifully familiar.'
  },
  {
    icon: 'bi-bounding-box-circles',
    title: 'Clean, Precision Finish',
    text: 'Laser-cut edges help you create crisp outlines and smooth colour flow, so every rangoli looks neat, balanced, and professionally finished.'
  },
  {
    icon: 'bi-magic',
    title: 'Decorate in Minutes',
    text: 'Place the stencil, add your colours, and lift it away. No drawing skills, messy outlines, or complicated setup — just beautiful floor art in moments.'
  },
  {
    icon: 'bi-droplet-half',
    title: 'Easy to Clean & Store',
    text: 'Water-resistant surfaces wipe clean quickly and stack neatly, keeping your stencils fresh and ready for the next pooja, festival, or family celebration.'
  },
  {
    icon: 'bi-geo-alt',
    title: 'Made in Nashik, Loved Across India',
    text: 'Designed and finished with care in our Nashik studio, then delivered to homes in Pune, Mumbai, and across India for every festive occasion.'
  }
];

const steps = [
  {
    number: '01',
    icon: 'bi-grid',
    title: 'Choose Your Design',
    text: 'Pick a rangoli pattern that matches your celebration, entrance, or pooja space.'
  },
  {
    number: '02',
    icon: 'bi-pin-angle',
    title: 'Place the Stencil',
    text: 'Lay it flat on a clean floor and secure the edges for a steady, smudge-free finish.'
  },
  {
    number: '03',
    icon: 'bi-palette',
    title: 'Add Your Colours',
    text: 'Fill the open spaces with rangoli powder, petals, or colours of your choice.'
  },
  {
    number: '04',
    icon: 'bi-stars',
    title: 'Lift to Reveal',
    text: 'Remove the stencil gently and enjoy a crisp, colourful rangoli in minutes.'
  }
];

const materials = [
  {
    icon: 'bi-gem',
    name: 'Acrylic Stencils',
    tag: 'Crisp & durable',
    text: 'Smooth, sturdy, and easy to wipe clean. A dependable choice for sharp outlines and repeat festive use.'
  },
  {
    icon: 'bi-square',
    name: 'High-Grade MDF',
    tag: 'Stable & detailed',
    text: 'Strong and smooth-edged, MDF works beautifully for intricate patterns and larger rangoli layouts.'
  },
  {
    icon: 'bi-bounding-box',
    name: 'Flexible Polymer',
    tag: 'Light & adaptable',
    text: 'A lightweight, flexible option that is simple to place, store, and carry to celebrations anywhere.'
  }
];

const faqs = [
  {
    question: 'Are Mohiniraj rangoli stencils reusable?',
    answer: 'Yes. Our acrylic, MDF, and polymer stencils are designed for repeated use. Wipe them clean after each celebration and store them flat for the next occasion.'
  },
  {
    question: 'Which materials are used to make the stencils?',
    answer: 'We use sturdy acrylic, high-grade MDF, and flexible polymer. Each material is chosen for clean edges, durability, and easy maintenance.'
  },
  {
    question: 'Can I use the stencils for festivals other than Diwali?',
    answer: 'Absolutely. Our designs work for Ganesh Chaturthi, Navratri, Onam, Pongal, weddings, pooja rooms, and everyday festive décor.'
  },
  {
    question: 'Do you deliver rangoli stencils outside Nashik?',
    answer: 'Yes. Mohiniraj stencils are delivered across India, including Pune, Mumbai, and other cities. Visit our collection or contact the studio for help choosing a design.'
  }
];

export function WhyMohinirajPage() {
  return `
    <main class="why-page">

      <!-- Hero -->
      <section class="wm-section wm-hero" aria-labelledby="wm-title">
        <span class="wm-blob wm-blob-gold wm-blob-a" aria-hidden="true"></span>
        <span class="wm-blob wm-blob-maroon wm-blob-b" aria-hidden="true"></span>
        <span class="wm-blob wm-blob-gold wm-blob-c" aria-hidden="true"></span>

        <div class="container">
          <nav class="wm-breadcrumb" aria-label="Breadcrumb" data-aos="fade-down">
            <a href="/">Home</a>
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
            <a href="/#about">About Us</a>
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
            <span aria-current="page">Why Mohiniraj</span>
          </nav>

          <div class="wm-hero-grid">
            <div class="wm-hero-copy" data-aos="fade-right">
              <span class="wm-eyebrow">
                <i class="bi bi-patch-check" aria-hidden="true"></i>
                Why Choose Us
              </span>

              <h1 class="wm-title" id="wm-title">
                Why Mohiniraj
                <span>Designed for Elegance,<br />Built to Last.</span>
              </h1>

              <p class="wm-lead">
                Mohiniraj rangoli stencils help families create crisp, colourful
                floor art without the mess, guesswork, or years of practice.
                Every design blends India’s traditional motifs with reusable
                materials made to last.
              </p>

              <p>
                From festive entrances to everyday pooja rooms, our stencils
                bring precision, beauty, and a little more joy to every
                celebration.
              </p>

              <div class="wm-actions">
                <a href="/designs" class="wm-btn wm-btn-primary">
                  Explore Stencils
                  <i class="bi bi-arrow-right" aria-hidden="true"></i>
                </a>
                <a href="/contact.html" class="wm-btn wm-btn-outline">
                  Talk to Our Studio
                  <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
                </a>
              </div>
            </div>

            <div class="wm-hero-visual" data-aos="zoom-in" data-aos-delay="150">
              <div class="wm-medallion">
                <span class="wm-medallion-ring" aria-hidden="true"></span>
                <span class="wm-medallion-rangoli" aria-hidden="true"></span>
                <span class="wm-medallion-letter" aria-hidden="true">म</span>
              </div>

              <div class="wm-hero-badge">
                <span class="wm-badge-number">100+</span>
                <span class="wm-badge-text">Reusable Designs<br />for Every Celebration</span>
              </div>
            </div>
          </div>

          <div class="wm-trust-strip" data-aos="fade-up" data-aos-delay="260">
            <span><i class="bi bi-gem" aria-hidden="true"></i> Premium Materials</span>
            <span><i class="bi bi-flower1" aria-hidden="true"></i> Authentic Patterns</span>
            <span><i class="bi bi-geo-alt" aria-hidden="true"></i> Made in Nashik</span>
          </div>
        </div>
      </section>

      <!-- Benefits -->
      <section class="wm-section wm-benefits" aria-labelledby="wm-benefits-title">
        <span class="wm-blob wm-blob-gold wm-blob-a" aria-hidden="true"></span>
        <span class="wm-blob wm-blob-maroon wm-blob-b" aria-hidden="true"></span>

        <div class="container">
          <div class="wm-section-head" data-aos="fade-up">
            <span class="wm-eyebrow">
              <i class="bi bi-stars" aria-hidden="true"></i>
              The Mohiniraj Difference
            </span>
            <h2 class="wm-section-title" id="wm-benefits-title">
              Beautiful Rangoli,
              <span>Made Simple</span>
            </h2>
            <p>
              Thoughtful materials, authentic patterns, and a finish that feels
              effortless — here is what makes Mohiniraj a trusted choice for
              festive homes.
            </p>
          </div>

          <div class="wm-benefit-grid">
            ${benefits
              .map(
                (item, i) => `
              <article class="wm-benefit-card" data-aos="fade-up" data-aos-delay="${100 + (i % 3) * 110}">
                <span class="wm-card-blob" aria-hidden="true"></span>
                <span class="wm-card-rangoli" aria-hidden="true"></span>

                <span class="wm-card-icon" aria-hidden="true">
                  <i class="bi ${item.icon}"></i>
                </span>

                <h3>${item.title}</h3>
                <p>${item.text}</p>

                <span class="wm-card-arrow" aria-hidden="true">
                  <i class="bi bi-arrow-up-right"></i>
                </span>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Process -->
      <section class="wm-section wm-process" aria-labelledby="wm-process-title">
        <span class="wm-blob wm-blob-light wm-blob-a" aria-hidden="true"></span>
        <span class="wm-blob wm-blob-light wm-blob-b" aria-hidden="true"></span>

        <div class="container">
          <div class="wm-section-head wm-section-head-light" data-aos="fade-up">
            <span class="wm-eyebrow wm-eyebrow-light">
              <i class="bi bi-magic" aria-hidden="true"></i>
              How It Works
            </span>
            <h2 class="wm-section-title" id="wm-process-title">
              From Stencil to Stunning
              <span>in Four Simple Steps</span>
            </h2>
            <p>
              No experience needed. Just a clean surface, your favourite
              colours, and a few minutes to create something beautiful.
            </p>
          </div>

          <div class="wm-step-grid">
            ${steps
              .map(
                (step, i) => `
              <article class="wm-step-card" data-aos="fade-up" data-aos-delay="${100 + i * 100}">
                <span class="wm-step-blob" aria-hidden="true"></span>
                <span class="wm-step-number" aria-hidden="true">${step.number}</span>

                <span class="wm-step-icon" aria-hidden="true">
                  <i class="bi ${step.icon}"></i>
                </span>

                <h3>${step.title}</h3>
                <p>${step.text}</p>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Materials -->
      <section class="wm-section wm-materials" aria-labelledby="wm-materials-title">
        <span class="wm-blob wm-blob-gold wm-blob-a" aria-hidden="true"></span>
        <span class="wm-blob wm-blob-gold wm-blob-b" aria-hidden="true"></span>

        <div class="container">
          <div class="wm-section-head" data-aos="fade-up">
            <span class="wm-eyebrow">
              <i class="bi bi-layers" aria-hidden="true"></i>
              Crafted to Last
            </span>
            <h2 class="wm-section-title" id="wm-materials-title">
              Three Materials.
              <span>One Beautiful Finish.</span>
            </h2>
            <p>
              Every material is chosen for clean edges, dependable strength, and
              the kind of easy care that keeps your festive favourites ready.
            </p>
          </div>

          <div class="wm-material-grid">
            ${materials
              .map(
                (material, i) => `
              <article class="wm-material-card" data-aos="fade-up" data-aos-delay="${100 + i * 120}">
                <span class="wm-material-blob" aria-hidden="true"></span>
                <span class="wm-material-rangoli" aria-hidden="true"></span>

                <span class="wm-material-icon" aria-hidden="true">
                  <i class="bi ${material.icon}"></i>
                </span>

                <span class="wm-material-tag">${material.tag}</span>
                <h3>${material.name}</h3>
                <p>${material.text}</p>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section class="wm-section wm-faq" aria-labelledby="wm-faq-title">
        <span class="wm-blob wm-blob-maroon wm-blob-a" aria-hidden="true"></span>
        <span class="wm-blob wm-blob-gold wm-blob-b" aria-hidden="true"></span>

        <div class="container">
          <div class="wm-faq-layout">
            <div class="wm-faq-intro" data-aos="fade-right">
              <span class="wm-eyebrow">
                <i class="bi bi-question-circle" aria-hidden="true"></i>
                Good to Know
              </span>
              <h2 class="wm-section-title" id="wm-faq-title">
                Frequently Asked
                <span>Questions</span>
              </h2>
              <p>
                Quick answers about materials, reuse, festivals, and delivery —
                so you can choose your next rangoli stencil with confidence.
              </p>
              <a href="/#contact" class="wm-text-link">
                Still have a question?
                <i class="bi bi-arrow-right" aria-hidden="true"></i>
              </a>
            </div>

            <div class="wm-faq-list" data-aos="fade-left">
              ${faqs
                .map(
                  (faq, i) => `
                <details class="wm-faq-item" name="why-mohiniraj-faq"${i === 0 ? ' open' : ''}>
                  <summary>
                    <span>${faq.question}</span>
                    <i class="bi bi-plus-lg" aria-hidden="true"></i>
                  </summary>
                  <p>${faq.answer}</p>
                </details>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

    </main>
  `;
}

export function initWhyMohinirajPage() {
  const faqList = document.querySelector('.wm-faq-list');
  if (!faqList || faqList.dataset.faqInit === '1') return;
  faqList.dataset.faqInit = '1';

  const items = Array.from(faqList.querySelectorAll('.wm-faq-item'));
  if (!items.length) return;

  // Native grouped details handle this in modern browsers.
  if ('name' in document.createElement('details')) return;

  items.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      items.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });
}
