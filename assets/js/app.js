/*
 * File: assets/js/app.js
 * Description: Initializes Lucide icons and scroll reveal animations for the WayMark landing page.
 * Version: 1.0.0
 */

(function initializeWaymarkLandingPage() {
  const REVEAL_THRESHOLD = 0.12;
  const REVEAL_OFFSET = 40;

  if (window.lucide) {
    window.lucide.createIcons();
  }

  const revealElements = document.querySelectorAll('.reveal');

  if (!revealElements.length) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: REVEAL_THRESHOLD,
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });

  window.addEventListener('load', () => {
    revealElements.forEach((element) => {
      const elementBounds = element.getBoundingClientRect();

      if (elementBounds.top < window.innerHeight - REVEAL_OFFSET) {
        element.classList.add('active');
      }
    });
  });
})();