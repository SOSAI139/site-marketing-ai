/* Swiper integration for Babe Killa video discovery. Native grid remains the fallback. */
(() => {
  const root = document.querySelector('.bk-video-swiper');
  if (!root || typeof window.Swiper !== 'function') return;
  const slides = root.querySelectorAll('.swiper-slide');
  if (slides.length < 2) return;

  root.classList.add('bk-swiper-ready');
  new window.Swiper(root, {
    slidesPerView: 1.08,
    spaceBetween: 16,
    speed: 420,
    watchOverflow: true,
    grabCursor: true,
    keyboard: { enabled: true, onlyInViewport: true },
    navigation: {
      nextEl: '.bk-video-next',
      prevEl: '.bk-video-prev'
    },
    pagination: {
      el: '.bk-video-pagination',
      clickable: true
    },
    breakpoints: {
      640: { slidesPerView: 2, spaceBetween: 18 },
      980: { slidesPerView: 2.5, spaceBetween: 20 }
    },
    a11y: {
      enabled: true,
      prevSlideMessage: 'Previous videos',
      nextSlideMessage: 'Next videos',
      paginationBulletMessage: 'Go to video {{index}}'
    }
  });
})();
