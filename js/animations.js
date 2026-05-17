/* ==========================================================================
   ✨ REELFLUX® — SCROLL ANIMATIONS
   ========================================================================== */

(function () {
  'use strict';


  // ─── Wait for DOM ────────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  
  // ── 5. Hero elements — animate via main.js after loader ──────────
  window.triggerHeroAnimations = function() {
    const HERO_SELECTORS = [
      '.hero .reveal-up',
      '.hero .reveal-left',
      '.hero .reveal-right',
      '.hero .reveal-scale',
      '.hero .reveal-fade',
      '.hero .zoom-in',
      '.hero .blur-in',
      '.hero .flip-in',
      '.hero .stagger-children',
    ].join(', ');

    const heroEls = document.querySelectorAll(HERO_SELECTORS);
    heroEls.forEach((el, i) => {
      const baseDelay = 0.1;
      const existingDelay = el.style.getPropertyValue('--delay') || el.dataset.delay;
      if (!existingDelay) {
        el.style.setProperty('--delay', `${(baseDelay + i * 0.08).toFixed(2)}s`);
      }
      requestAnimationFrame(() => el.classList.add('active'));
    });
  };

  function init() {

    // ── 1. Collect all animatable selectors (excluding hero children) ──────
    const SELECTORS = [
      '.reveal-up',
      '.reveal-left',
      '.reveal-right',
      '.reveal-scale',
      '.reveal-fade',
      '.zoom-in',
      '.blur-in',
      '.flip-in',
      '.stagger-children',
    ].map(s => `${s}:not(.hero *)`).join(', ');

    const elements = document.querySelectorAll(SELECTORS);
    if (!elements.length) return;

    // ── 2. Observer config ─────────────────────────────────────────────────
    //    rootMargin: pull trigger point up slightly so animation
    //    starts just as the element enters view, not after.
    //    threshold: lower value = triggers earlier = less jarring on fast scroll
    const observer = new IntersectionObserver(onIntersect, {
      root: null,
      rootMargin: '0px 0px -6% 0px',
      threshold: 0.08,
    });

    elements.forEach(el => observer.observe(el));

    // ── 3. Callback ────────────────────────────────────────────────────────
    function onIntersect(entries, obs) {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;

        // Read optional per-element delay (set via style="--delay: 0.1s")
        // Falls back to data-delay attribute, then to auto-stagger index
        const inlineDelay = el.style.getPropertyValue('--delay');
        const dataDelay = el.dataset.delay;
        const delay = inlineDelay || dataDelay || getAutoDelay(el);

        if (delay && delay !== '0s' && delay !== '0') {
          el.style.setProperty('--delay', delay);
        }

        // Use rAF to batch DOM writes and avoid layout thrashing
        requestAnimationFrame(() => {
          el.classList.add('active');
        });

        // Unobserve — each element animates once
        obs.unobserve(el);
      });
    }

    // ── 4. Auto-stagger siblings ───────────────────────────────────────────
    //    If an element has no explicit delay but its siblings do,
    //    compute a 70ms stagger offset from its index in the parent.
    function getAutoDelay(el) {
      const parent = el.parentElement;
      if (!parent) return null;

      // Only stagger direct siblings that share the same animation class
      const siblings = Array.from(parent.children).filter(child =>
        child.classList.contains('reveal-up') ||
        child.classList.contains('reveal-left') ||
        child.classList.contains('reveal-right') ||
        child.classList.contains('reveal-scale') ||
        child.classList.contains('zoom-in') ||
        child.classList.contains('blur-in') ||
        child.classList.contains('flip-in')
      );

      if (siblings.length < 2) return null;  // No stagger needed for solo elements

      const index = siblings.indexOf(el);
      if (index <= 0) return null;

      return `${(index * 0.07).toFixed(2)}s`;
    }



    // ── 6. Stagger-children — mark parent active, CSS handles kids ──────────
    //    '.stagger-children' parent just needs .active; CSS nth-child delays do the rest
    document.querySelectorAll('.stagger-children:not(.hero *)').forEach(parent => {
      observer.observe(parent);
    });

  } // end init()

})();