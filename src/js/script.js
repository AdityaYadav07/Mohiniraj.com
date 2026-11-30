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