/*
 * File: assets/js/app.js
 * Description: Initializes Lucide icons, scroll reveal animations, phone screenshot carousel, and video modal for the WayMark landing page.
 * Version: 1.0.0
 */

(function initializeWaymarkLandingPage() {
  const REVEAL_THRESHOLD = 0.12;
  const REVEAL_OFFSET = 40;
  const CAROUSEL_INTERVAL = 3000; // 3 seconds

  if (window.lucide) {
    window.lucide.createIcons();
  }

  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length) {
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
  }

  // Phone screenshot carousel
  const screenshots = document.querySelectorAll('.phone-screenshot');
  if (screenshots.length > 0) {
    let currentIndex = 0;

    setInterval(() => {
      screenshots[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % screenshots.length;
      screenshots[currentIndex].classList.add('active');
    }, CAROUSEL_INTERVAL);
  }

  // Video Modal functionality
  const watchDemoBtn = document.getElementById('watchDemoBtn');
  const videoModal = document.getElementById('videoModal');
  const closeModal = document.getElementById('closeModal');
  const youtubeVideo = document.getElementById('youtubeVideo');
  const videoUrl = 'https://www.youtube.com/embed/k6GOHz0osOY?autoplay=1';

  if (watchDemoBtn && videoModal && closeModal && youtubeVideo) {
    watchDemoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      videoModal.classList.add('active');
      youtubeVideo.src = videoUrl;
      document.body.style.overflow = 'hidden';
    });

    closeModal.addEventListener('click', () => {
      videoModal.classList.remove('active');
      youtubeVideo.src = '';
      document.body.style.overflow = '';
    });

    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) {
        videoModal.classList.remove('active');
        youtubeVideo.src = '';
        document.body.style.overflow = '';
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && videoModal.classList.contains('active')) {
        videoModal.classList.remove('active');
        youtubeVideo.src = '';
        document.body.style.overflow = '';
      }
    });
  }
})();
