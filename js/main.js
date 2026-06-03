/**
 * BLOGR LANDING PAGE - MAIN JAVASCRIPT
 * Handles:
 * - Mobile navigation toggle
 * - Dropdown menus (desktop hover + mobile click)
 * - Keyboard accessibility
 * - Smooth scroll
 * - Intersection Observer for animations
 * - Dark mode preference detection
 */
(function () {
  'use strict';

  // ============================================================
  // DOM ELEMENTS
  // ============================================================
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.querySelector('.nav__menu');
  const dropdownTriggers = document.querySelectorAll('.dropdown__trigger');
  const body = document.body;

  // ============================================================
  // MOBILE NAVIGATION TOGGLE
  // ============================================================
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('active');

      // Prevent body scroll when menu is open
      if (!isExpanded) {
        body.style.overflow = 'hidden';
      } else {
        body.style.overflow = '';
      }
    });

    // Close mobile menu on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('active');
        body.style.overflow = '';
        navToggle.focus();
      }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (e) {
      if (
        navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('active');
        body.style.overflow = '';
      }
    });
  }

  // ============================================================
  // DROPDOWN MENUS
  // ============================================================
  dropdownTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();

      // Check if currently open
      const isExpanded = this.getAttribute('aria-expanded') === 'true';

      // Close all other dropdowns first
      closeAllDropdowns();

      // Toggle current dropdown
      if (!isExpanded) {
        this.setAttribute('aria-expanded', 'true');
      }
    });

    // Keyboard support
    trigger.addEventListener('keydown', function (e) {
      const menu = this.nextElementSibling;
      if (!menu) return;

      const items = menu.querySelectorAll('a');
      const firstItem = items[0];
      const lastItem = items[items.length - 1];

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        this.setAttribute('aria-expanded', 'true');
        firstItem.focus();
      }

      if (e.key === 'Escape') {
        this.setAttribute('aria-expanded', 'false');
        this.focus();
      }
    });
  });

  // Keyboard navigation within dropdowns
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAllDropdowns();
      if (document.activeElement) {
        const parentDropdown = document.activeElement.closest('.dropdown');
        if (parentDropdown) {
          const trigger = parentDropdown.querySelector('.dropdown__trigger');
          if (trigger) {
            trigger.setAttribute('aria-expanded', 'false');
            trigger.focus();
          }
        }
      }
    }

    // Arrow key navigation in dropdown
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const activeEl = document.activeElement;
      if (activeEl && activeEl.closest('.dropdown__menu')) {
        e.preventDefault();
        const menu = activeEl.closest('.dropdown__menu');
        const items = Array.from(menu.querySelectorAll('a'));
        const currentIndex = items.indexOf(activeEl);

        let nextIndex;
        if (e.key === 'ArrowDown') {
          nextIndex = currentIndex + 1 >= items.length ? 0 : currentIndex + 1;
        } else {
          nextIndex = currentIndex - 1 < 0 ? items.length - 1 : currentIndex - 1;
        }
        items[nextIndex].focus();
      }
    }
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.dropdown')) {
      closeAllDropdowns();
    }
  });

  function closeAllDropdowns() {
    dropdownTriggers.forEach(function (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
    });
  }

  // ============================================================
  // INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
  // ============================================================
  if ('IntersectionObserver' in window) {
    const animatedElements = document.querySelectorAll('.section, .feature');

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    animatedElements.forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
      el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
      observer.observe(el);
    });
  }

  // ============================================================
  // SMOOTH SCROLL FOR ANCHOR LINKS (POLYFILL FOR OLDER BROWSERS)
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ============================================================
  // PERFORMANCE: DEFER NON-CRITICAL IMAGES
  // ============================================================
  document.addEventListener('DOMContentLoaded', function () {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    if ('loading' in HTMLImageElement.prototype) {
      // Native lazy loading is supported — already handled by attribute
    } else {
      // Fallback for browsers without native lazy loading
      lazyImages.forEach(function (img) {
        img.setAttribute('loading', 'lazy');
      });
    }
  });

  console.log('Blogr Landing Page — Ready');
})();
