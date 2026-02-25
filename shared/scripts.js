/**
 * 中国古代历史编年志 - 共享JavaScript工具
 * Shared Utilities v1.0
 */

(function() {
  'use strict';

  /* ========================================
     1. Initialize Lucide Icons
     ======================================== */
  
  function initLucideIcons() {
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    } else {
      // Retry after a short delay if lucide is not loaded yet
      setTimeout(initLucideIcons, 100);
    }
  }

  /* ========================================
     2. Mobile Menu Toggle
     ======================================== */
  
  function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuBackdrop = document.getElementById('mobile-menu-backdrop');
    const mobileMenuPanel = document.getElementById('mobile-menu-panel');
    const closeBtn = document.getElementById('mobile-menu-close');
    const menuIcon = document.getElementById('menu-icon');

    if (!menuBtn || !mobileMenu) return;

    let isMenuOpen = false;

    function openMenu() {
      isMenuOpen = true;
      mobileMenu.classList.remove('hidden');
      
      // Animate backdrop
      setTimeout(() => {
        mobileMenuBackdrop.classList.remove('opacity-0');
      }, 10);
      
      // Animate panel
      setTimeout(() => {
        mobileMenuPanel.classList.remove('translate-x-full');
      }, 10);

      // Change menu icon to X
      if (menuIcon) {
        menuIcon.setAttribute('data-lucide', 'x');
        lucide.createIcons();
      }

      // Prevent body scroll
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      isMenuOpen = false;
      
      // Animate panel out
      mobileMenuPanel.classList.add('translate-x-full');
      
      // Animate backdrop out
      mobileMenuBackdrop.classList.add('opacity-0');

      // Wait for animation to finish before hiding
      setTimeout(() => {
        mobileMenu.classList.add('hidden');
      }, 300);

      // Change menu icon back to menu
      if (menuIcon) {
        menuIcon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
      }

      // Restore body scroll
      document.body.style.overflow = '';
    }

    menuBtn.addEventListener('click', function() {
      if (isMenuOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeMenu);
    }

    if (mobileMenuBackdrop) {
      mobileMenuBackdrop.addEventListener('click', closeMenu);
    }

    // Close menu when clicking on a link
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(function(link) {
      link.addEventListener('click', closeMenu);
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && isMenuOpen) {
        closeMenu();
      }
    });
  }

  /* ========================================
     3. Navigation Background on Scroll
     ======================================== */
  
  function initNavScroll() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateNav() {
      const scrollY = window.scrollY;

      if (scrollY > 50) {
        nav.classList.add('bg-[#1A1A1A]/95', 'backdrop-blur-md', 'shadow-lg');
      } else {
        nav.classList.remove('bg-[#1A1A1A]/95', 'backdrop-blur-md', 'shadow-lg');
      }

      lastScrollY = scrollY;
      ticking = false;
    }

    window.addEventListener('scroll', function() {
      if (!ticking) {
        window.requestAnimationFrame(updateNav);
        ticking = true;
      }
    }, { passive: true });

    // Initial check
    updateNav();
  }

  /* ========================================
     4. Scroll Animation Observer
     ======================================== */
  
  function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.scroll-animate');
    
    if (animatedElements.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -20% 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry, index) {
        if (entry.isIntersecting) {
          // Add stagger delay for siblings
          const siblings = Array.from(entry.target.parentElement.children);
          const siblingIndex = siblings.indexOf(entry.target);
          const staggerDelay = siblingIndex * 100;

          setTimeout(function() {
            entry.target.classList.add('animated');
            
            // Apply the appropriate animation class
            if (entry.target.classList.contains('animate-fadeInUp')) {
              entry.target.style.animation = 'fadeInUp 600ms cubic-bezier(0.25, 0.1, 0.25, 1) forwards';
            } else if (entry.target.classList.contains('animate-scaleIn')) {
              entry.target.style.animation = 'scaleIn 500ms cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards';
            } else if (entry.target.classList.contains('animate-slideInLeft')) {
              entry.target.style.animation = 'slideInLeft 600ms cubic-bezier(0.25, 0.1, 0.25, 1) forwards';
            } else if (entry.target.classList.contains('animate-slideInRight')) {
              entry.target.style.animation = 'slideInRight 600ms cubic-bezier(0.25, 0.1, 0.25, 1) forwards';
            }
          }, staggerDelay);

          // Unobserve after animation
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animatedElements.forEach(function(element) {
      observer.observe(element);
    });
  }

  /* ========================================
     5. Counter Animation
     ======================================== */
  
  function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-counter]');
    
    if (counters.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5
    };

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.getAttribute('data-counter'), 10);
          const duration = parseInt(counter.getAttribute('data-duration'), 10) || 2000;
          const suffix = counter.getAttribute('data-suffix') || '';
          
          animateCounter(counter, target, duration, suffix);
          observer.unobserve(counter);
        }
      });
    }, observerOptions);

    counters.forEach(function(counter) {
      observer.observe(counter);
    });
  }

  function animateCounter(element, target, duration, suffix) {
    const startTime = performance.now();
    const startValue = 0;

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out function
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(startValue + (target - startValue) * easeOut);
      
      element.textContent = currentValue + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target + suffix;
      }
    }

    requestAnimationFrame(updateCounter);
  }

  /* ========================================
     6. Current Year for Copyright
     ======================================== */
  
  function initCopyrightYear() {
    const yearElement = document.getElementById('copyright-year');
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }

  /* ========================================
     7. Active Navigation Link
     ======================================== */
  
  function initActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    navLinks.forEach(function(link) {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('text-[#C9A227]');
        link.classList.remove('text-white/90');
      }
    });
  }

  /* ========================================
     8. Smooth Scroll for Anchor Links
     ======================================== */
  
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const navHeight = document.getElementById('main-nav')?.offsetHeight || 64;
          const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  /* ========================================
     9. Utility Functions (Global)
     ======================================== */

  // Debounce function
  window.debounce = function(func, wait) {
    let timeout;
    return function executedFunction() {
      const context = this;
      const args = arguments;
      const later = function() {
        timeout = null;
        func.apply(context, args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  };

  // Throttle function
  window.throttle = function(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(function() {
          inThrottle = false;
        }, limit);
      }
    };
  };

  // Format number with commas
  window.formatNumber = function(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Check if element is in viewport
  window.isInViewport = function(element, offset) {
    offset = offset || 0;
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= -offset &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  };

  /* ========================================
     10. Initialize All on DOM Ready
     ======================================== */
  
  function init() {
    initLucideIcons();
    initMobileMenu();
    initNavScroll();
    initScrollAnimations();
    initCounterAnimation();
    initCopyrightYear();
    initActiveNavLink();
    initSmoothScroll();
  }

  // Run initialization when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-initialize icons after dynamic content loads
  window.reinitIcons = function() {
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  };

})();
