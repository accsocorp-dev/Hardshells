import './styles.css';
import { initAnimations } from './animations.js';

function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.dataset.open = mobileMenu.classList.contains('hidden') ? 'false' : 'true';
  });
}

function initAnchorLinks() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });

      const mobileMenu = document.getElementById('mobile-menu');
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        mobileMenu.dataset.open = 'false';
      }
    });
  });
}

function initTestimonialsSlider() {
  const slider = document.getElementById('slider');
  const prevButton = document.getElementById('prev');
  const nextButton = document.getElementById('next');
  const dotsContainer = document.getElementById('dots');
  if (!slider || !prevButton || !nextButton || !dotsContainer) return;

  const testimonials = Array.from(slider.children);
  const slideCount = testimonials.length;
  let currentIndex = 0;
  let autoplayInterval = null;

  function getSlidesPerView() {
    return window.innerWidth >= 768 ? 3 : 1;
  }

  function getMaxIndex() {
    return Math.max(0, slideCount - getSlidesPerView());
  }

  function updateDots() {
    const maxIndex = getMaxIndex();
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    Array.from(dotsContainer.children).forEach((dot, idx) => {
      dot.classList.toggle('bg-white', idx === currentIndex);
      dot.classList.toggle('bg-blue-300/50', idx !== currentIndex);
    });
  }

  function createDots() {
    const maxIndex = getMaxIndex();
    dotsContainer.innerHTML = '';
    for (let i = 0; i <= maxIndex; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'w-2.5 h-2.5 rounded-full bg-blue-300/50 mx-1.5 transition-all duration-300';
      dot.addEventListener('click', () => {
        goToSlide(i);
        resetAutoplay();
      });
      dotsContainer.appendChild(dot);
    }
    updateDots();
  }

  function goToSlide(index) {
    const maxIndex = getMaxIndex();
    currentIndex = Math.max(0, Math.min(index, maxIndex));
    
    // Calculate translate percentage based on screen size
    const isDesktop = window.innerWidth >= 768;
    // Desktop: 33.333% + gap compensation | Mobile: 100% + gap compensation
    const slideWidth = isDesktop ? 33.3333 : 100;
    const gapOffset = isDesktop ? 0.5 : 0.75; // accounts for tailwind gap-3 (12px)
    
    const translatePercent = currentIndex * (slideWidth + gapOffset);
    slider.style.transform = `translateX(-${translatePercent}%)`;
    
    updateDots();
  }

  function nextSlide() {
    const maxIndex = getMaxIndex();
    currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    goToSlide(currentIndex);
  }

  function prevSlide() {
    const maxIndex = getMaxIndex();
    currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
    goToSlide(currentIndex);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayInterval = window.setInterval(nextSlide, 5000);
  }

  function stopAutoplay() {
    if (autoplayInterval) {
      window.clearInterval(autoplayInterval);
      autoplayInterval = null;
    }
  }

  function resetAutoplay() {
    startAutoplay();
  }

  // Button Listeners
  nextButton.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
  });
  
  prevButton.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
  });

  // Pause on hover
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);

  // Responsive re-calculation
  window.addEventListener('resize', () => {
    createDots();
    goToSlide(currentIndex);
  });

  createDots();
  goToSlide(0);
  startAutoplay();
}

function initContactForm() {
  const form = document.getElementById('myForm');
  const submitBtn = document.getElementById('submit');
  if (!form || !submitBtn) return;

  const originalClass = submitBtn.className;
  const originalHtml = submitBtn.innerHTML;

  form.addEventListener('submit', async (event) => {
    // Keep formsubmit.co behavior, but give instant UX feedback.
    // Let the browser submit after we update UI by not calling preventDefault.
    submitBtn.className =
      'w-full bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-md text-lg font-semibold transition duration-300';
    submitBtn.innerHTML = 'Submitted! <i class="fa-solid fa-check"></i>';

    window.setTimeout(() => {
      submitBtn.className = originalClass;
      submitBtn.innerHTML = originalHtml;
    }, 5000);
  });
}

function initMarqueeAccessibility() {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  if (!reduce) return;
  const marquee = document.querySelector('.marquee-track');
  if (marquee) marquee.style.transform = 'translateX(0)';
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initAnchorLinks();
  initTestimonialsSlider();
  initContactForm();
  initMarqueeAccessibility();
  initAnimations();
});

