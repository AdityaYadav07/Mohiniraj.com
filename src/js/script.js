// hero auto slider jsx


export function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    const prevButton = document.querySelector('.hero-prev');
    const nextButton = document.querySelector('.hero-next');

    if (!slides.length) return;

    let currentSlide = 0;
    let sliderInterval;

    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function previousSlide() {
        showSlide(currentSlide - 1);
    }

    function startSlider() {
        clearInterval(sliderInterval);
        sliderInterval = setInterval(nextSlide, 5000);
    }

    nextButton?.addEventListener('click', () => {
        nextSlide();
        startSlider();
    });

    prevButton?.addEventListener('click', () => {
        previousSlide();
        startSlider();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            startSlider();
        });
    });

    const heroSection = document.querySelector('.hero-section');

    heroSection?.addEventListener('mouseenter', () => {
        clearInterval(sliderInterval);
    });

    heroSection?.addEventListener('mouseleave', startSlider);

    showSlide(0);
    startSlider();
}



// about us counter



export function initAboutCounters() {
  const counters = document.querySelectorAll('.about-section .counter');

  if (!counters.length) {
    console.warn('About counters not found!');
    return;
  }

  const animateCounter = (counter) => {
    const target = Number(counter.getAttribute('data-target'));

    if (!Number.isFinite(target)) return;

    const duration = 2500;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);

      counter.textContent = Math.floor(target * easeOut).toLocaleString('en-IN');

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString('en-IN');
      }
    }

    requestAnimationFrame(updateCounter);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    counters.forEach((counter) => observer.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }
}


// bestseller favorites + small UI enhancements

export function initBestsellers() {
  const section = document.querySelector('.bestseller-section');

  if (!section) return;

  const cards = section.querySelectorAll('.bs-card');
  const storageKey = 'mohiniraj:wishlist';
  let favorites = [];

  try {
    favorites = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(favorites)) favorites = [];
  } catch {
    favorites = [];
  }

  const showToast = (message) => {
    let toast = document.querySelector('.bs-toast');

    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'bs-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  };

  cards.forEach((card) => {
    const priceWrap = card.querySelector('.bs-price-wrap');
    const oldPrice = card.querySelector('.bs-price-old');
    const newPrice = card.querySelector('.bs-price-new');

    if (priceWrap && oldPrice && newPrice && !priceWrap.querySelector('.bs-offer')) {
      const oldValue = Number(oldPrice.textContent.replace(/[^\d.]/g, ''));
      const newValue = Number(newPrice.textContent.replace(/[^\d.]/g, ''));

      if (oldValue > newValue && newValue > 0) {
        const discount = Math.round((1 - newValue / oldValue) * 100);
        const offer = document.createElement('span');
        offer.className = 'bs-offer';
        offer.textContent = `${discount}% OFF`;
        priceWrap.prepend(offer);
      }
    }

    const favBtn = card.querySelector('.bs-fav-btn');

    if (!favBtn) return;

    const productName = card.querySelector('.bs-name')?.textContent.trim() || 'Product';
    const icon = favBtn.querySelector('i');

    const applyState = (isActive, notify = false) => {
      favBtn.classList.toggle('is-active', isActive);
      favBtn.setAttribute('aria-pressed', String(isActive));
      favBtn.setAttribute('aria-label', isActive ? `Remove ${productName} from favorites` : `Add ${productName} to favorites`);
      favBtn.setAttribute('title', isActive ? 'Remove from favorites' : 'Add to favorites');
      favBtn.setAttribute('data-tooltip', isActive ? 'Remove from wishlist' : 'Add to wishlist');

      if (icon) {
        icon.classList.toggle('bi-heart-fill', isActive);
        icon.classList.toggle('bi-heart', !isActive);
      }

      if (notify) {
        showToast(isActive ? `${productName} added to your wishlist` : `${productName} removed from your wishlist`);
      }
    };

    applyState(favorites.includes(productName));

    favBtn.addEventListener('click', () => {
      const isActive = !favBtn.classList.contains('is-active');

      if (isActive) {
        favorites.push(productName);
      } else {
        favorites = favorites.filter((item) => item !== productName);
      }

      favorites = [...new Set(favorites)];

      try {
        localStorage.setItem(storageKey, JSON.stringify(favorites));
      } catch {
        // Storage may be unavailable; UI state still works for this session.
      }

      applyState(isActive, true);
    });
  });
}


// Reviews auto scroller — 5s per 3-card view (desktop/tablet), 2s per card (mobile)
export function initReviewsScroller() {
  const section = document.querySelector('.reviews-section');
  const viewport = section?.querySelector('.reviews-viewport');
  const track = viewport?.querySelector('.reviews-track');
  const groups = track ? track.querySelectorAll('.reviews-group') : [];

  if (!section || !viewport || !track || groups.length < 2) return;

  const wideDots = Array.from(section.querySelectorAll('.reviews-dots-wide .review-dot'));
  const mobileDots = Array.from(section.querySelectorAll('.reviews-dots-mobile .review-dot'));
  const mobileQuery = window.matchMedia('(max-width: 767.98px)');

  const transitionMs = 600;
  let isMobile = mobileQuery.matches;
  let totalSteps = isMobile ? 6 : 2;
  let intervalMs = isMobile ? 2000 : 5000;
  let step = 0;
  let timer = null;
  let snapTimer = null;
  let resizeTimer = null;
  let paused = false;

  const activeDots = () => (isMobile ? mobileDots : wideDots);

  const paint = (index, animate) => {
    // Both groups are identical, so one group width equals totalSteps card pitches.
    const groupWidth = groups[1].offsetLeft - groups[0].offsetLeft;
    const stepWidth = groupWidth / totalSteps;

    track.style.transition = animate
      ? `transform ${transitionMs}ms cubic-bezier(.4, 0, .2, 1)`
      : 'none';
    track.style.transform = `translate3d(${-index * stepWidth}px, 0, 0)`;

    const activeIndex = ((index % totalSteps) + totalSteps) % totalSteps;
    activeDots().forEach((dot, i) => {
      dot.classList.toggle('is-active', i === activeIndex);
      dot.setAttribute('aria-current', i === activeIndex ? 'true' : 'false');
    });
  };

  const advance = () => {
    if (paused) return;

    step += 1;
    paint(step, true);

    // Slide into the duplicate group, then snap back seamlessly.
    if (step === totalSteps) {
      clearTimeout(snapTimer);
      snapTimer = setTimeout(() => {
        step = 0;
        paint(0, false);
      }, transitionMs + 40);
    }
  };

  const start = () => {
    clearInterval(timer);
    if (paused) return;
    timer = setInterval(advance, intervalMs);
  };

  const bindDots = (dots) => {
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        step = index;
        clearTimeout(snapTimer);
        paint(step, true);
        start();
      });
    });
  };

  bindDots(wideDots);
  bindDots(mobileDots);

  viewport.addEventListener('mouseenter', () => {
    paused = true;
    clearInterval(timer);
  });
  viewport.addEventListener('mouseleave', () => {
    paused = false;
    start();
  });

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      clearInterval(timer);
      clearTimeout(snapTimer);
      isMobile = mobileQuery.matches;
      totalSteps = isMobile ? 6 : 2;
      intervalMs = isMobile ? 2000 : 5000;
      step = 0;
      paint(0, false);
      start();
    }, 150);
  });

  // Recalculate once web fonts have settled so card widths are final.
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => paint(step, false));
  }

  step = 0;
  paint(0, false);
  start();
}