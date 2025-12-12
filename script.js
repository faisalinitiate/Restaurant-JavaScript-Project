

    document.addEventListener('DOMContentLoaded', () => {
      const menuToggle = document.getElementById('menu-toggle');
      const nav = document.getElementById('nav');
      const header = document.getElementById('header');
      const links = document.querySelectorAll('.nav-link');
      const sections = document.querySelectorAll('section');
      const searchBtn = document.getElementById('search-icon');
      const searchContainer = document.getElementById('searchContainer');

      // Toggle nav on small screens
      menuToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
        if (window.innerWidth <= 480) {
          header.classList.toggle('expanded');
        }
      });

      // Toggle search bar
      searchBtn.addEventListener('click', () => {
        searchContainer.classList.toggle('active');
        if (searchContainer.classList.contains('active')) {
          document.getElementById('search-input').focus();
        }
      });

      // Scroll spy
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            links.forEach(link => {
              link.classList.remove('active');
              if (link.getAttribute('href').substring(1) === entry.target.id) {
                link.classList.add('active');
              }
            });
          }
        });
      }, { threshold: 0.6 });

      sections.forEach(section => observer.observe(section));

           let currentSlide = 0;
      const slides = document.querySelectorAll('.slide');
      const slideInterval = 5000;

      function showSlide(index) {
        slides.forEach((slide, i) => {
          slide.classList.toggle('active', i === index);
        });
      }

      function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
      }

      setInterval(nextSlide, slideInterval);
      showSlide(currentSlide);
    });

    // Manual Dish Slider
// Carousel for Signature Dishes
// Enhanced Carousel for Signature Dishes
const track = document.getElementById('dishCarousel');
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

let currentSlide = 0;

function updateCarousel() {
  const slideWidth = slides[0].offsetWidth;
  track.style.transform = `translateX(-${slideWidth * currentSlide}px)`;
}

nextBtn.addEventListener('click', () => {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    updateCarousel();
  }
});

prevBtn.addEventListener('click', () => {
  if (currentSlide > 0) {
    currentSlide--;
    updateCarousel();
  }
});

window.addEventListener('resize', updateCarousel);
window.addEventListener('load', updateCarousel);

// Newsletter form feedback (you can enhance later)
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".newsletter-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.querySelector("input").value;
    if (email.trim()) {
      alert(`Thank you for subscribing, ${email}!`);
      form.reset();
    }
  });
});


// ===== FEATURED DISHES CAROUSEL MODULE =====
(() => {
  const dishTrack = document.getElementById('dishCarousel');
  const dishViewport = document.getElementById('dishViewport');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');

  if (!dishTrack || !dishViewport) return;

  let slides = Array.from(dishTrack.querySelectorAll('.carousel-slide'));
  let currentIndex = 0;
  let slideW = 0;
  let slideGap = 0;
  let maxIndex = Math.max(0, slides.length - 1);

  // compute width + gap of one slide (reliable in all browsers)
  function computeSizes() {
    slides = Array.from(dishTrack.querySelectorAll('.carousel-slide'));
    if (slides.length === 0) return;

    const rect = slides[0].getBoundingClientRect();
    const style = getComputedStyle(slides[0]);
    const marginRight = parseFloat(style.marginRight || 0);
    const marginLeft = parseFloat(style.marginLeft || 0);
    slideW = Math.round(rect.width + marginLeft + marginRight);
    slideGap = marginLeft + marginRight;
    maxIndex = Math.max(0, slides.length - 1);
  }

  function clampIndex(i) {
    if (i < 0) return 0;
    if (i > maxIndex) return maxIndex;
    return i;
  }

  // move track to show slide at currentIndex
  function updateTrack(animate = true) {
    if (!slides.length) return;
    // ensure we never leave empty space at the end: if next slide would show blank,
    // align so last slide is fully visible.
    const viewportW = dishViewport.clientWidth;
    const totalWidth = slideW * slides.length;
    let offset = slideW * currentIndex;

    // If remaining content less than viewport, shift so right edge aligns.
    if (offset + viewportW > totalWidth) {
      offset = Math.max(0, totalWidth - viewportW);
    }

    if (!animate) dishTrack.style.transition = 'none';
    else dishTrack.style.transition = '';

    dishTrack.style.transform = `translateX(-${offset}px)`;

    if (!animate) {
      // force repaint then restore transition
      void dishTrack.offsetHeight;
      dishTrack.style.transition = '';
    }
  }

  // next / prev handlers
  function gotoNext() {
    currentIndex = clampIndex(currentIndex + 1);
    updateTrack();
  }
  function gotoPrev() {
    currentIndex = clampIndex(currentIndex - 1);
    updateTrack();
  }

  // attach events
  nextBtn?.addEventListener('click', gotoNext);
  prevBtn?.addEventListener('click', gotoPrev);

  // keyboard arrows when carousel is focused
  dishTrack.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') gotoNext();
    if (e.key === 'ArrowLeft') gotoPrev();
  });

  // touch support (swipe)
  let touchStartX = 0;
  let touchDelta = 0;
  dishViewport.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchDelta = 0;
  }, { passive: true });

  dishViewport.addEventListener('touchmove', (e) => {
    if (!e.touches || e.touches.length === 0) return;
    const x = e.touches[0].clientX;
    touchDelta = x - touchStartX;
  }, { passive: true });

  dishViewport.addEventListener('touchend', () => {
    const threshold = 40; // minimum px to count as swipe
    if (touchDelta < -threshold) gotoNext();
    if (touchDelta > threshold) gotoPrev();
    touchStartX = 0;
    touchDelta = 0;
  });

  // recalc on resize
  let resizeTimer = null;
  function onResize() {
    computeSizes();
    // ensure current index still valid
    currentIndex = clampIndex(currentIndex);
    updateTrack(false);
  }

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(onResize, 120);
  });

  // initialize once DOM is ready
  computeSizes();
  updateTrack(false);

  // If images load after init, recompute
  const imgs = dishTrack.querySelectorAll('img');
  let loadedCount = 0;
  imgs.forEach(img => {
    if (img.complete) {
      loadedCount++;
      return;
    }
    img.addEventListener('load', () => {
      loadedCount++;
      if (loadedCount === imgs.length) {
        computeSizes();
        updateTrack(false);
      }
    });
  });
})();

 