const posts = [
  {
    index: '01',
    date: '2026-10-13',
    dateLabel: '13 Oct 2026',
    read: '2 min read',
    title: 'Five rangoli ideas for a festive entrance',
    excerpt:
      'From lotus mandalas to classic Sanskar Bharti borders, here are five patterns that welcome guests beautifully.',
    author: 'Mohiniraj Rangoli Team',
    avatar: 'M',
    link: '/pages/blog/five-rangoli-ideas-festive-entrance.html'
  },
  {
    index: '02',
    date: '2026-10-07',
    dateLabel: '07 Oct 2026',
    read: '2 min read',
    title: 'How to care for your reusable stencil',
    excerpt:
      'A short care routine keeps polymer, acrylic and MDF stencils crisp season after season.',
    author: 'Mohiniraj Rangoli Team',
    avatar: 'M',
    link: '/pages/blog/care-for-reusable-rangoli-stencil.html'
  },
  {
    index: '03',
    date: '2026-10-01',
    dateLabel: '01 Oct 2026',
    read: '2 min read',
    title: 'From Sanskar Bharti to kolam: a beginner guide',
    excerpt:
      'Two living traditions, one shared spirit. Here is how to recognise and try both.',
    author: 'Mohiniraj Rangoli Team',
    avatar: 'M',
    link: '/pages/blog/sanskar-bharti-to-kolam-beginner-guide.html'
  }
];

export function BlogSection() {
  return `
    <section class="blog-section" id="blog" aria-labelledby="blog-title">

      <!-- Footer-style rangoli decor, static (no animation) -->
      <span class="blog-decor" aria-hidden="true">
        <span class="blog-blob blog-blob-one"></span>
        <span class="blog-blob blog-blob-two"></span>
        <span class="blog-blob blog-blob-center"></span>
        <span class="blog-rangoli blog-rangoli-left"></span>
        <span class="blog-rangoli blog-rangoli-right"></span>
      </span>

      <div class="container">

        <div class="blog-heading text-center" data-aos="fade-up">
          <span class="blog-label">
            <i class="bi bi-journal-text" aria-hidden="true"></i>
            From the Blog
          </span>

          <h2 id="blog-title" class="blog-title">
            Rangoli Ideas, Tips &amp;
            <span>Festive Decor Inspiration</span>
          </h2>
        </div>

        <div class="row g-4">

          ${posts
            .map(
              (post, i) => `
            <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="${100 + i * 120}">
              <article class="blog-card">

                <div class="blog-card-media">
                  <span class="blog-media-blob" aria-hidden="true"></span>
                  <span class="blog-media-rangoli" aria-hidden="true"></span>
                  <span class="blog-index" aria-hidden="true">${post.index}</span>

                  <span class="blog-readtime">
                    <i class="bi bi-clock" aria-hidden="true"></i>
                    ${post.read}
                  </span>

                  <time class="blog-date" datetime="${post.date}">${post.dateLabel}</time>
                </div>

                <div class="blog-card-body">
                  <h3 class="blog-card-title">
                    <a href="${post.link}">${post.title}</a>
                  </h3>

                  <p class="blog-card-text">${post.excerpt}</p>

                  <div class="blog-card-footer">
                    <span class="blog-author">
                      <span class="blog-avatar" aria-hidden="true">${post.avatar}</span>
                      ${post.author}
                    </span>

                    <a href="${post.link}" class="blog-read-btn">
                      Read
                      <i class="bi bi-arrow-right" aria-hidden="true"></i>
                    </a>
                  </div>
                </div>

              </article>
            </div>`
            )
            .join('')}

        </div>

        <div class="blog-actions" data-aos="fade-up" data-aos-delay="480">
          <a href="/blog.html" class="blog-viewall-btn">
            View All Articles
            <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </a>
        </div>

      </div>
    </section>
  `;
}
