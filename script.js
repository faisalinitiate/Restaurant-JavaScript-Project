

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

 