/**
 * Main JavaScript
 * Minimal, vanilla JavaScript for enhanced interactivity
 * Maintains performance and accessibility
 */

(function() {
    'use strict';

    let lastScrollTop = 0;

    /**
     * Header shrink on scroll behavior
     * Reduces padding when user scrolls down
     */
    function initHeaderScroll() {
        const header = document.querySelector('.header');
        if (!header) return;

        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        }, false);
    }

    /**
     * Smooth scroll behavior for anchor links
     * Fallback for older browsers
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    /**
     * Add active state to navigation links
     * Highlights the current page in navigation
     */
    function initActiveNav() {
        const navLinks = document.querySelectorAll('.header__nav-link');
        const currentPath = window.location.pathname.replace(/\/$/, '') || '/';

        navLinks.forEach(link => {
            const href = link.getAttribute('href').replace(/\/$/, '') || '/';
            
            if (href === currentPath || 
                (href === '/' && (currentPath === '' || currentPath === '/'))) {
                link.classList.add('is-active');
            } else {
                link.classList.remove('is-active');
            }
        });
    }

    /**
     * Add print-friendly styles and behavior
     */
    function initPrint() {
        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('print');
            mediaQuery.addListener(function(mq) {
                if (mq.matches) {
                    document.body.classList.add('is-printing');
                } else {
                    document.body.classList.remove('is-printing');
                }
            });
        }
    }

    /**
     * Optimize for older browsers
     * Add touch support detection
     */
    function initTouchDetection() {
        if (window.ontouchstart !== undefined) {
            document.body.classList.add('has-touch');
        }
    }

    /**
     * Initialize all features when DOM is ready
     */
    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        initHeaderScroll();
        initSmoothScroll();
        initActiveNav();
        initPrint();
        initTouchDetection();
    }

    // Start initialization
    init();
})();
