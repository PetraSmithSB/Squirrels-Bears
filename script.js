/* ============================================================
   SQUIRRELS & BEARS — SCRIPTS
   ============================================================ */

(function () {
    'use strict';

    /* -------------------------
       Navigation: scroll state + hamburger
    ------------------------- */
    const navbar  = document.getElementById('navbar');
    const burger  = document.getElementById('burger');
    const navMenu = document.getElementById('navLinks');

    function updateNav() {
        if (window.scrollY > 60) {
            navbar.classList.add('nav--solid');
        } else {
            navbar.classList.remove('nav--solid');
        }
    }

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();

    // Hamburger toggle
    burger.addEventListener('click', function () {
        const isOpen = navMenu.classList.toggle('open');
        burger.classList.toggle('open', isOpen);
        burger.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    navMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navMenu.classList.remove('open');
            burger.classList.remove('open');
            burger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
        if (navMenu.classList.contains('open') &&
            !navMenu.contains(e.target) &&
            !burger.contains(e.target)) {
            navMenu.classList.remove('open');
            burger.classList.remove('open');
            burger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });


    /* -------------------------
       Scroll Reveal (IntersectionObserver)
    ------------------------- */
    var revealEls = document.querySelectorAll('.fade-up');

    if ('IntersectionObserver' in window) {
        var revealObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    revealObs.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        revealEls.forEach(function (el) { revealObs.observe(el); });
    } else {
        // Fallback: just show everything
        revealEls.forEach(function (el) { el.classList.add('in-view'); });
    }


    /* -------------------------
       Active nav link on scroll
    ------------------------- */
    var sections = document.querySelectorAll('section[id], div[id]');
    var navLinks = document.querySelectorAll('.nav__links a[href^="#"]');

    function setActiveLink() {
        var scrollY = window.scrollY + 100;
        var active  = null;

        sections.forEach(function (sec) {
            if (sec.offsetTop <= scrollY) {
                active = sec.id;
            }
        });

        navLinks.forEach(function (link) {
            link.classList.toggle(
                'is-active',
                link.getAttribute('href') === '#' + active
            );
        });
    }

    window.addEventListener('scroll', setActiveLink, { passive: true });


    /* -------------------------
       Contact Form (client-side feedback only)
       — hook up to your preferred backend / Formspree / Netlify Forms
    ------------------------- */
    var form       = document.getElementById('contactForm');
    var submitBtn  = document.getElementById('submitBtn');
    var successMsg = document.getElementById('formSuccess');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Basic validation
            var name    = form.querySelector('#f-name');
            var email   = form.querySelector('#f-email');
            var message = form.querySelector('#f-message');
            var valid   = true;

            [name, email, message].forEach(function (field) {
                field.style.borderColor = '';
                if (!field.value.trim()) {
                    field.style.borderColor = '#E05252';
                    valid = false;
                }
            });

            if (!valid) return;

            // Simulate send (replace this block with a real fetch/POST)
            submitBtn.disabled    = true;
            submitBtn.textContent = 'Sending…';

            setTimeout(function () {
                submitBtn.textContent = 'Message sent!';
                submitBtn.style.background    = '#2D7D52';
                submitBtn.style.borderColor   = '#2D7D52';
                successMsg.textContent        = 'Thanks — we\'ll be in touch soon.';
                form.reset();

                setTimeout(function () {
                    submitBtn.disabled          = false;
                    submitBtn.textContent       = 'Send message';
                    submitBtn.style.background  = '';
                    submitBtn.style.borderColor = '';
                    successMsg.textContent      = '';
                }, 4000);
            }, 900);
        });
    }

})();
