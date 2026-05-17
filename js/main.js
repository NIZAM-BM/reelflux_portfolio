function initMain() {
  // --- LOADER ---
  const loader = document.getElementById('loader');
  if (loader) {
    const hideLoader = () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        // Trigger hero animations
        setTimeout(() => {
          if (typeof window.triggerHeroAnimations === 'function') {
            window.triggerHeroAnimations();
          } else {
            document.querySelectorAll('.hero .reveal-up, .hero .reveal-right').forEach(el => {
              el.classList.add('active');
            });
          }
          animateNumbers();
        }, 400);
      }, 500);
    };

    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
      // Absolute fallback
      setTimeout(hideLoader, 2000);
    }
  }


  // --- NAVBAR ---
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
  // Start fully transparent — no forced class

  // Mobile Menu Toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      document.body.classList.toggle('menu-open');
    });

    // Close on any link click inside mobile menu
    const allMenuLinks = mobileMenu.querySelectorAll('a');
    allMenuLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.classList.remove('menu-open');
      });
    });
  }

  // --- NUMBER COUNTER ANIMATION ---
  function animateNumbers() {
    const stats = document.querySelectorAll('.stat-num');
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-count'));
      const duration = 2000;
      const stepTime = Math.abs(Math.floor(duration / target));
      let current = 0;
      
      const timer = setInterval(() => {
        current += 1;
        stat.innerText = current;
        if (current >= target) {
          clearInterval(timer);
          stat.innerText = target;
        }
      }, stepTime);
    });
  }
  // --- HERO PARALLAX --- (desktop only, disabled on mobile to prevent zoom)
  const heroBg = document.querySelector('.hero-bg-img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      if (window.innerWidth <= 768) {
        heroBg.style.transform = 'none';
        return;
      }
      const scroll = window.scrollY;
      heroBg.style.transform = `scale(1.1) translateY(${scroll * 0.1}px)`;
    });
  }


}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMain);
} else {
  initMain();
}
