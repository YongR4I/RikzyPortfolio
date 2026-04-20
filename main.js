document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    // Only run custom cursor logic if device supports fine pointing (mouse)
    if (window.matchMedia("(pointer: fine)").matches && cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Dot moves instantly
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Outline follows somewhat smoothly
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 400, fill: "forwards" });
        });

        // Hover effect sizes it up
        const interactives = document.querySelectorAll('a, button, .magnetic, .magnetic-text');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.classList.remove('hover');
            });
        });

        // Magnetic Effect
        const magnetics = document.querySelectorAll('.magnetic');
        magnetics.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const position = el.getBoundingClientRect();
                const x = e.clientX - position.left - position.width / 2;
                const y = e.clientY - position.top - position.height / 2;
                
                // Subtle movement
                el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = `translate(0px, 0px)`;
            });
        });
        
        // Small text magnetic effect
        const magneticTexts = document.querySelectorAll('.magnetic-text');
        magneticTexts.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const position = el.getBoundingClientRect();
                const x = e.clientX - position.left - position.width / 2;
                const y = e.clientY - position.top - position.height / 2;
                el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = `translate(0px, 0px)`;
            });
        });
    }

    // Fullscreen Mobile Menu
    const menuBtn = document.querySelector('.menu-btn');
    const overlayMenu = document.querySelector('.overlay-menu');
    const overlayLinks = document.querySelectorAll('.overlay-links a');

    if (menuBtn && overlayMenu) {
        menuBtn.addEventListener('click', () => {
            const isActive = overlayMenu.classList.contains('active');
            if (isActive) {
                overlayMenu.classList.remove('active');
                menuBtn.textContent = 'Menu';
                document.body.style.overflow = '';
            } else {
                overlayMenu.classList.add('active');
                menuBtn.textContent = 'Close';
                document.body.style.overflow = 'hidden';
            }
        });

        overlayLinks.forEach(link => {
            link.addEventListener('click', () => {
                overlayMenu.classList.remove('active');
                menuBtn.textContent = 'Menu';
                document.body.style.overflow = '';
            });
        });
    }

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach((el) => {
        observer.observe(el);
    });

    // Check elements immediately if they are already in view
    setTimeout(() => {
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('visible');
            }
        });
    }, 50);
});