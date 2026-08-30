document.addEventListener('DOMContentLoaded', () => {
    // =========== Load Testimonials from DB ===========
    if (typeof TestimonialsDB !== 'undefined') {
        const track = document.getElementById('testimonialsTrack');
        if (track) {
            const all = TestimonialsDB.getAll();
            track.innerHTML = all.map(t => TestimonialsDB.renderCard(t)).join('');
        }
    }

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');

        // Change icon based on state
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Scroll Animation Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger number counting if it's a stat item
                if (entry.target.classList.contains('stat-item')) {
                    const h3 = entry.target.querySelector('h3');
                    if (h3) animateValue(h3);
                }

                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Elements to animate
    const animatedElements = document.querySelectorAll('.product-card, .feature-item, .section-header, .about-content p, .testimonial-card, .gifting-content, .stat-item, .hero-content > *');

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(12px)';
        el.style.transition = `opacity 0.45s ease-out ${index % 3 * 0.08}s, transform 0.45s ease-out ${index % 3 * 0.08}s`; // Staggered delay
        observer.observe(el);
    });

    // Add visible class styling dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Number Counting Animation
    function animateValue(obj) {
        let text = obj.innerText;
        let isPercentage = text.includes('%');
        let isPlus = text.includes('+');
        let end = parseInt(text.replace(/[^0-9]/g, ''));

        if (isNaN(end)) return;

        let start = 0;
        let duration = 2000;
        let range = end - start;
        let current = start;
        let increment = end > 50 ? Math.ceil(end / 50) : 1;
        let stepTime = Math.abs(Math.floor(duration / (range / increment)));

        let timer = setInterval(function () {
            current += increment;
            if (current >= end) {
                current = end;
                clearInterval(timer);
            }
            obj.innerHTML = (isPlus ? '+' : '') + current + (isPercentage ? '%' : '') + (text.includes('/') ? '24/7' : ''); // Preserve formatting logic
            // Simple logic restoration:
            if (text.includes('24/7')) obj.innerHTML = '24/7';
            else obj.innerHTML = (isPlus ? '+' : '') + current + (isPercentage ? '%' : '');
        }, stepTime);
    }

    // Auto Horizontal Scroll for Testimonials (slow, pauses on hover/touch)
    const sliderContainer = document.querySelector('.testimonials-slider-container');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (sliderContainer && !prefersReducedMotion) {
        let isHovered = false;

        sliderContainer.addEventListener('mouseenter', () => isHovered = true);
        sliderContainer.addEventListener('mouseleave', () => isHovered = false);
        sliderContainer.addEventListener('touchstart', () => isHovered = true, { passive: true });

        // Much slower auto-scroll (was every 30ms — now every 120ms)
        setInterval(() => {
            if (!isHovered) {
                // Determine direction based on scroll position/direction
                sliderContainer.scrollBy({ left: -1, behavior: 'auto' });

                // If reached the end (leftmost), reset to start (rightmost 0)
                if (Math.abs(sliderContainer.scrollLeft) >= (sliderContainer.scrollWidth - sliderContainer.clientWidth - 2)) {
                    sliderContainer.scrollLeft = 0;
                }
            }
        }, 120);
    }

    // Reset mobile menu state when resizing back to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
});
