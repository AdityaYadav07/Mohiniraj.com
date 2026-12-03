
/* =========================================
   MOHINIRAJ - COMPLETE BLOG PAGE
   ========================================= */

import AOS from 'aos';

// =========================================
// BLOG DATA
// =========================================

const blogPostPath = (slug) => `/pages/blog/${slug}.html`;

const blogPosts = [
  {
    id: 1,
    slug: 'traditional-rangoli-designs',
    category: 'Rangoli Designs',
    date: 'November 20, 2026',
    readTime: '5 min read',
    title: 'Traditional Rangoli Designs to Decorate Your Home',
    description:
      'Discover beautiful traditional rangoli patterns and creative ideas to make your home entrance more welcoming and attractive.',
    author: 'Mohiniraj Team',
    initial: 'M',
    icon: 'bi-flower1',
    tip: 'Place a few diyas or a small flower bowl at the centre of the design to draw the eye.',
    content: [
      'Rangoli is more than decoration at the entrance of an Indian home. A traditional design welcomes guests with colour, warmth and a sense of celebration. From simple floral circles to detailed peacock motifs, the patterns carry generations of meaning and make even a small doorway feel special.',
      'Some of the most loved traditional designs include the lotus, kalash, peacock, diya and geometric border patterns. Lotus rangoli symbolises purity, while a kalash pattern is often chosen for pooja rooms and festive occasions. For daily use, keep the design light and open; for festivals, add layers of petals, dots and borders.',
      'Choose colours that match your home and the occasion. Marigold yellow, deep maroon, fresh green and ivory work beautifully together. A reusable stencil helps you get clean outlines and balanced symmetry, so you can finish a welcoming entrance design in minutes instead of hours.'
    ]
  },
  {
    id: 2,
    slug: 'how-to-use-rangoli-stencils',
    category: 'Stencil Guide',
    date: 'November 15, 2026',
    readTime: '4 min read',
    title: 'How to Use Rangoli Stencils for Perfect Designs',
    description:
      'Learn how to use reusable rangoli stencils and create clean, beautiful and symmetrical rangoli patterns with ease.',
    author: 'Mohiniraj Team',
    initial: 'M',
    icon: 'bi-grid-3x3',
    tip: 'Use a small funnel or spoon for fine lines and a soft brush to clean the edges.',
    content: [
      'Rangoli stencils are a simple way to create neat, symmetrical patterns without years of practice. They are especially helpful when you want a clean border, a repeating motif or a design that looks balanced from every side.',
      'Start with a clean, dry floor. Place the stencil flat and hold it gently so it does not slip. Fill the open areas with rangoli powder, dry flower petals or coloured sand, working from the outer edge towards the centre. Lift the stencil straight up and repeat the pattern around the design.',
      'For multicolour rangoli, use a separate stencil for each colour or cover the unused areas with paper while filling. Clean the stencil after use and store it flat. With a little practice, you can mix two or three patterns and create a design that looks completely your own.'
    ]
  },
  {
    id: 3,
    slug: 'festival-rangoli-ideas',
    category: 'Festival Inspiration',
    date: 'November 10, 2026',
    readTime: '6 min read',
    title: 'Beautiful Rangoli Ideas for Indian Festivals',
    description:
      'Explore festive rangoli decoration ideas inspired by Indian traditions, colours and beautiful artistic patterns.',
    author: 'Mohiniraj Team',
    initial: 'M',
    icon: 'bi-stars',
    tip: 'Battery-operated diyas are a safe choice for entrances with children or pets.',
    content: [
      'Festivals in India are full of colour, light and shared traditions, and rangoli sits right at the heart of that celebration. A bright design at the entrance sets a festive mood for Diwali, Ganesh Chaturthi, Navratri, Onam and Pongal.',
      'For Diwali, try a diya-centred rangoli with marigold petals and warm gold tones. A Ganesh motif works beautifully for Ganesh Chaturthi, while floral pookalam patterns suit Onam. During Navratri, repeating geometric designs in bright pink, orange and green bring energy to the doorway.',
      'Keep the design comfortable for the space you have. A small apartment entrance can use a compact stencil and a few flowers, while a larger courtyard can carry a full circular pattern. Reusable stencils make it easy to recreate your favourite festive design every year.'
    ]
  },
  {
    id: 4,
    slug: 'maintain-reusable-rangoli-stencils',
    category: 'Stencil Care',
    date: 'November 05, 2026',
    readTime: '4 min read',
    title: 'How to Clean and Maintain Reusable Rangoli Stencils',
    description:
      'Follow simple cleaning and storage tips to maintain your rangoli stencils and keep them ready for future celebrations.',
    author: 'Mohiniraj Team',
    initial: 'M',
    icon: 'bi-droplet',
    tip: 'Wipe both sides of the stencil, not just the top, to prevent colour transfer.',
    content: [
      'Reusable rangoli stencils are an investment that can last for many festivals when they are cleaned and stored correctly. A few simple habits keep the edges crisp and the surface free from stains.',
      'After use, shake off loose powder and brush the stencil gently with a soft brush. If colour has settled in the openings, rinse with lukewarm water and a mild soap, then pat dry with a soft cloth. Avoid hot water, harsh cleaners and rough scrubbing, which can dull the surface or damage fine edges.',
      'Store stencils flat in a dry place, away from direct sunlight and heavy objects. Keeping them in a folder or between clean sheets of paper prevents scratches. Before the next festival, check the edges and give the stencil a quick wipe so it is ready to use.'
    ]
  },
  {
    id: 5,
    slug: 'sanskar-bharti-rangoli-patterns',
    category: 'Rangoli Designs',
    date: 'October 28, 2026',
    readTime: '5 min read',
    title: 'Understanding Sanskar Bharti Rangoli Patterns',
    description:
      'Discover the beauty of Sanskar Bharti rangoli and learn about its traditional patterns, colours and decorative elements.',
    author: 'Mohiniraj Team',
    initial: 'M',
    icon: 'bi-flower2',
    tip: 'Keep the centre of the design slightly open so a diya or idol can sit comfortably.',
    content: [
      'Sanskar Bharti rangoli is a traditional style known for its balanced layouts and meaningful symbols. It is often seen at pooja ceremonies, festivals and family functions, where the design adds a sense of devotion and order.',
      'The patterns usually combine a central lotus or kalash with symmetrical borders, floral curves and small geometric details. Every element is placed with care, which is why the style looks calm and complete even when the colour palette is simple.',
      'A stencil makes Sanskar Bharti patterns easier to recreate because the curves and repeats stay precise. Choose maroon, gold, ivory and green for a classic look, or soften the palette with pastel shades for a modern home. Place the finished rangoli at the entrance or in front of the pooja room for a graceful focal point.'
    ]
  },
  {
    id: 6,
    slug: 'acrylic-vs-mdf-rangoli-stencils',
    category: 'Buying Guide',
    date: 'October 20, 2026',
    readTime: '5 min read',
    title: 'Acrylic vs MDF Rangoli Stencils: What to Choose?',
    description:
      'Understand the differences between acrylic and MDF rangoli stencils to choose the right option for your decoration needs.',
    author: 'Mohiniraj Team',
    initial: 'M',
    icon: 'bi-layers',
    tip: 'Keep a small acrylic stencil for borders and a larger one for the main motif.',
    content: [
      'Acrylic and MDF are two popular materials for rangoli stencils, and both can help you create clean, repeatable designs. The right choice depends on how often you use the stencil, the look you want and your budget.',
      'Acrylic stencils are strong, smooth and easy to wipe clean. They handle repeated use well and keep crisp edges over time, which makes them a good fit for families who decorate often or for decorators who work on many events. MDF stencils are lighter on the pocket and have a warm, matte finish. They work well for occasional use, but they should not be soaked in water for long periods because moisture can warp the material.',
      'If you want a stencil for frequent festival use, acrylic is the more durable option. For light, occasional crafting or a one-time event, MDF can be a practical choice. Whichever you pick, clean it gently and store it flat to get the best life from the stencil.'
    ]
  },
  {
    id: 7,
    slug: 'five-rangoli-ideas-festive-entrance',
    inListing: false,
    category: 'Festive Decor',
    date: 'October 13, 2026',
    readTime: '2 min read',
    title: 'Five rangoli ideas for a festive entrance',
    description:
      'From lotus mandalas to classic Sanskar Bharti borders, here are five patterns that welcome guests beautifully.',
    author: 'Mohiniraj Rangoli Team',
    initial: 'M',
    icon: 'bi-flower1',
    tip: 'Keep the centre of the design open for a diya so the entrance feels warm after sunset.',
    content: [
      'A festive entrance does not need a huge rangoli to feel special. A clear pattern, a few flowers and a warm diya can completely change the mood of the doorway. Start with the space you have and build the design around it.',
      'Try a lotus mandala for a classic look, a border patti along the threshold, a diya-centred circle for Diwali, a floral corner design for a soft welcome, or a simple geometric pattern for a modern home. Each idea can be mixed with petals, coloured powder or small decorative accents.',
      'Use a reusable stencil to keep the lines clean, then add your own touches with marigold, rose petals and tea lights. Choose two or three colours that match your home and let the design do the rest.'
    ]
  },
  {
    id: 8,
    slug: 'care-for-reusable-rangoli-stencil',
    inListing: false,
    category: 'Stencil Care',
    date: 'October 07, 2026',
    readTime: '2 min read',
    title: 'How to care for your reusable stencil',
    description:
      'A short care routine keeps polymer, acrylic and MDF stencils crisp season after season.',
    author: 'Mohiniraj Rangoli Team',
    initial: 'M',
    icon: 'bi-droplet',
    tip: 'Store stencils flat between clean sheets of paper so the edges do not bend.',
    content: [
      'A reusable rangoli stencil can stay crisp for years if it is cleaned after every use. The most important step is to remove colour before it dries and settles into the fine openings.',
      'Shake off loose powder and brush the stencil gently with a soft brush. For stubborn colour, rinse with lukewarm water and a little mild soap, then pat it dry with a soft cloth. Avoid hot water, harsh chemicals and rough scrubbing, especially on MDF stencils.',
      'Store the stencil flat in a dry place, away from direct sunlight and heavy objects. A folder or a clean sheet of paper between stencils prevents scratches and keeps the edges ready for the next festival.'
    ]
  },
  {
    id: 9,
    slug: 'sanskar-bharti-to-kolam-beginner-guide',
    inListing: false,
    category: 'Beginner Guide',
    date: 'October 01, 2026',
    readTime: '2 min read',
    title: 'From Sanskar Bharti to kolam: a beginner guide',
    description:
      'Two living traditions, one shared spirit. Here is how to recognise and try both.',
    author: 'Mohiniraj Rangoli Team',
    initial: 'M',
    icon: 'bi-grid-3x3',
    tip: 'Start with a small stencil and one colour before trying a full multicolour pattern.',
    content: [
      'Sanskar Bharti and kolam are both traditional floor-art styles, but they come from different regions and carry different visual rhythms. Sanskar Bharti designs often feel formal and symmetrical, while kolam patterns are built from dots and flowing lines.',
      'Sanskar Bharti rangoli usually features a central lotus or kalash, balanced borders and decorative motifs. Kolam is commonly drawn with a grid of dots and curved lines that join them, creating a meditative, geometric pattern. Both styles look beautiful at an entrance or in a pooja space.',
      'The easiest way to try either style is to start with a stencil. Pick a small pattern, use one or two colours, and focus on getting clean lines. Once you are comfortable, add borders, flowers or a second colour to make the design your own.'
    ]
  }
];

const blogListingPosts = blogPosts.filter((post) => post.inListing !== false);

// =========================================
// BLOG CARD
// =========================================

function createBlogCard(post, index = 0) {
  const delay = index * 100;
  const link = blogPostPath(post.slug);

  return `
    <div
      class="col-lg-4 col-md-6 mb-4"
      data-aos="fade-up"
      data-aos-delay="${delay}"
    >

      <article class="blog-page-card h-100">

        <!-- Visual -->
        <div class="blog-page-card-visual">

          <div class="blog-page-card-blob"></div>

          <div class="blog-page-card-rangoli">
            <i class="bi ${post.icon}"></i>
          </div>

          <span class="blog-page-card-number">
            ${String(post.id).padStart(2, '0')}
          </span>

          <span class="blog-page-category">
            ${post.category}
          </span>

        </div>

        <!-- Content -->
        <div class="blog-page-card-content">

          <div class="blog-page-card-meta">

            <span>
              <i class="bi bi-calendar3"></i>
              ${post.date}
            </span>

            <span>
              <i class="bi bi-clock"></i>
              ${post.readTime}
            </span>

          </div>

          <h2>
            <a href="${link}">${post.title}</a>
          </h2>

          <p>${post.description}</p>

          <!-- Footer -->
          <div class="blog-page-card-footer">

            <div class="blog-page-author">

              <span class="blog-page-avatar">
                ${post.initial}
              </span>

              <div>
                <strong>${post.author}</strong>
                <small>Editorial Team</small>
              </div>

            </div>

            <a
              href="${link}"
              class="blog-page-read-link"
              aria-label="Read ${post.title}"
            >
              Read More
              <i class="bi bi-arrow-right"></i>
            </a>

          </div>

        </div>

      </article>

    </div>
  `;
}

// =========================================
// BLOG LISTING PAGE
// =========================================

export function BlogPage() {

  return `

    <main class="blog-page">

      <!-- =================================
           HERO SECTION
      ================================== -->

      <section class="blog-page-hero">

        <div class="blog-page-decoration">

          <span class="blog-page-circle blog-page-circle-one"></span>
          <span class="blog-page-circle blog-page-circle-two"></span>

          <span class="blog-page-rangoli blog-page-rangoli-one"></span>
          <span class="blog-page-rangoli blog-page-rangoli-two"></span>

        </div>

        <div class="container">

          <div class="blog-page-hero-content">

            <span class="blog-page-eyebrow" data-aos="fade-down">
              <i class="bi bi-journal-richtext"></i>
              MOHINIRAJ BLOG
            </span>

            <h1 data-aos="fade-up" data-aos-delay="100">
              Discover the Art of
              <span>Beautiful Rangoli</span>
            </h1>

            <p data-aos="fade-up" data-aos-delay="200">
              Explore traditional rangoli designs, creative decoration
              ideas, stencil guides and festival inspiration. Find
              everything you need to make every celebration special.
            </p>

            <div
              class="blog-page-hero-meta"
              data-aos="fade-up"
              data-aos-delay="300"
            >

              <span>
                <i class="bi bi-flower1"></i>
                Traditional Designs
              </span>

              <span>
                <i class="bi bi-grid"></i>
                Stencil Guides
              </span>

              <span>
                <i class="bi bi-stars"></i>
                Festival Inspiration
              </span>

            </div>

          </div>

        </div>

      </section>


      <!-- =================================
           BLOG LISTING
      ================================== -->

      <section
        class="blog-page-listing"
        id="blog-guides"
      >

        <div class="container">

          <!-- Section Heading -->

          <div class="blog-page-section-heading">

            <div data-aos="fade-right">

              <span class="blog-page-small-label">
                EXPLORE OUR ARTICLES
              </span>

              <h2>
                From Our <span>Blog</span>
              </h2>

              <p>
                Discover useful tips, artistic ideas and everything
                about rangoli designs and reusable stencils.
              </p>

            </div>

            <div
              class="blog-page-count"
              data-aos="zoom-in"
              data-aos-delay="150"
            >

              <strong>${blogListingPosts.length.toString().padStart(2, '0')}</strong>

              <span>
                Articles<br>
                Available
              </span>

            </div>

          </div>


          <!-- Blog Cards -->

          <div class="row">

            ${blogListingPosts
              .map((post, index) => createBlogCard(post, index))
              .join('')}

          </div>

        </div>

      </section>


      <!-- =================================
           CTA SECTION
      ================================== -->

      <section class="blog-page-cta">

        <div class="container">

          <div class="blog-page-cta-inner" data-aos="zoom-in">

            <div class="blog-page-cta-icon">
              <i class="bi bi-flower2"></i>
            </div>

            <div class="blog-page-cta-content">

              <span>
                MAKE EVERY FESTIVAL SPECIAL
              </span>

              <h2>
                Bring Traditional Art to Your Home
              </h2>

              <p>
                Explore beautiful rangoli stencils and create
                stunning traditional designs with Mohiniraj.
              </p>

            </div>

            <a
              href="/designs"
              class="blog-page-cta-button"
            >
              Explore Stencils
              <i class="bi bi-arrow-right"></i>
            </a>

          </div>

        </div>

      </section>

    </main>

  `;

}

// =========================================
// BLOG DETAIL PAGE
// =========================================

export function BlogPostPage(slug) {

  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {

    return `
      <main class="blog-post-page">

        <section class="blog-post-hero">

          <div class="blog-post-decor" aria-hidden="true">
            <span class="blog-post-blob blog-post-blob-one"></span>
            <span class="blog-post-blob blog-post-blob-two"></span>
            <span class="blog-post-rangoli blog-post-rangoli-one"></span>
            <span class="blog-post-rangoli blog-post-rangoli-two"></span>
          </div>

          <div class="container">

            <div class="blog-post-hero-inner" data-aos="fade-up">

              <span class="blog-post-category">
                <i class="bi bi-journal-x"></i>
                Blog
              </span>

              <h1>Article Not Found</h1>

              <p>
                The article you are looking for may have moved.
                Browse all our rangoli guides instead.
              </p>

              <div class="blog-post-hero-actions">

                <a href="/blog.html" class="blog-post-btn blog-post-btn-primary">
                  <i class="bi bi-arrow-left"></i>
                  Back to Blog
                </a>

              </div>

            </div>

          </div>

        </section>

      </main>
    `;

  }

  return `
    <main class="blog-post-page">

      <!-- =================================
           HERO SECTION
      ================================== -->

      <section class="blog-post-hero">

        <div class="blog-post-decor" aria-hidden="true">
          <span class="blog-post-blob blog-post-blob-one"></span>
          <span class="blog-post-blob blog-post-blob-two"></span>
          <span class="blog-post-rangoli blog-post-rangoli-one"></span>
          <span class="blog-post-rangoli blog-post-rangoli-two"></span>
        </div>

        <div class="container">

          <nav
            class="blog-post-breadcrumb"
            aria-label="Breadcrumb"
            data-aos="fade-down"
          >
            <a href="/">Home</a>
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
            <a href="/blog.html">Blog</a>
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
            <span>${post.category}</span>
          </nav>

          <div class="blog-post-hero-inner" data-aos="fade-up">

            <span class="blog-post-category">
              <i class="bi ${post.icon}"></i>
              ${post.category}
            </span>

            <h1>${post.title}</h1>

            <p>${post.description}</p>

            <div class="blog-post-meta">

              <span>
                <i class="bi bi-calendar3" aria-hidden="true"></i>
                ${post.date}
              </span>

              <span>
                <i class="bi bi-clock" aria-hidden="true"></i>
                ${post.readTime}
              </span>

              <span>
                <i class="bi bi-person" aria-hidden="true"></i>
                ${post.author}
              </span>

            </div>

          </div>

        </div>

      </section>


      <!-- =================================
           ARTICLE BODY
      ================================== -->

      <section class="blog-post-body">

        <div class="container">

          <article class="blog-post-article" data-aos="fade-up">

            <div class="blog-post-article-top">

              <span class="blog-post-article-icon">
                <i class="bi ${post.icon}" aria-hidden="true"></i>
              </span>

              <span class="blog-post-article-label">
                Mohiniraj Blog
              </span>

            </div>

            <div class="blog-post-content">
              ${post.content.map((paragraph) => `<p>${paragraph}</p>`).join('')}
            </div>

            <div class="blog-post-tip">

              <i class="bi bi-lightbulb" aria-hidden="true"></i>

              <p>
                <strong>Quick tip:</strong>
                ${post.tip}
              </p>

            </div>

            <div class="blog-post-actions">

              <a href="/blog.html" class="blog-post-btn blog-post-btn-outline">
                <i class="bi bi-arrow-left"></i>
                Back to Blog
              </a>

              <a href="/designs" class="blog-post-btn blog-post-btn-primary">
                Shop Stencils
                <i class="bi bi-arrow-right"></i>
              </a>

            </div>

          </article>

        </div>

      </section>

    </main>
  `;

}

// =========================================
// BLOG PAGE INITIALIZATION
// =========================================

export function initBlogPage() {

  const blogPage = document.querySelector('.blog-page');

  if (!blogPage) return;

  // AOS is configured globally in main.js. Refresh after the
  // blog markup has been injected so all cards animate correctly.
  AOS.refreshHard();

}

// =========================================
// BLOG DETAIL PAGE INITIALIZATION
// =========================================

export function initBlogPostPage(slug) {

  const blogPostPage = document.querySelector('.blog-post-page');

  if (!blogPostPage) return;

  const post = blogPosts.find((item) => item.slug === slug);

  if (post) {

    document.title = `${post.title} | Mohiniraj Blog`;

    const metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (metaDescription) {
      metaDescription.setAttribute('content', post.description);
    }

  }

  AOS.refreshHard();

}
