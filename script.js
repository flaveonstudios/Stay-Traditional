        // ═══ STICKY NAVBAR SHRINK ON SCROLL ═══
        const navbar = document.getElementById('navbar');
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 60) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            lastScrollY = window.scrollY;
        }, { passive: true });

        // ═══ ACTIVE NAV LINK BASED ON SCROLL ═══
        const navLinks = document.querySelectorAll('.nav-links a');
        const sections = document.querySelectorAll('section[id]');

        function setActiveNav() {
            let scrollPos = window.scrollY + 150;

            sections.forEach(section => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                const id = section.getAttribute('id');

                if (scrollPos >= top && scrollPos < top + height) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === '#' + id) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }

        window.addEventListener('scroll', setActiveNav, { passive: true });

        // ═══ HAMBURGER MENU ═══
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('open');
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
            hamburger.setAttribute('aria-expanded', mobileMenu.classList.contains('open'));
        });

        // Close mobile menu on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });

        // ═══ SCROLL ANIMATIONS (Intersection Observer) ═══
        const fadeElements = document.querySelectorAll('.fade-up');

        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -60px 0px',
            threshold: 0.1
        };

        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        fadeElements.forEach(el => fadeObserver.observe(el));

        // ═══ DYNAMIC TODAY HIGHLIGHT ═══
        function highlightToday() {
            const today = new Date().getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
            const hoursRows = document.querySelectorAll('.hours-row');

            hoursRows.forEach(row => {
                const dayAttr = parseInt(row.getAttribute('data-day'));
                if (dayAttr === today) {
                    row.classList.add('today');
                    const daySpan = row.querySelector('.hours-day');
                    daySpan.innerHTML += ' <span style="font-size:0.65rem;color:var(--gold);font-weight:700;">● TODAY</span>';
                }
            });
        }

        highlightToday();

        // ═══ SMOOTH SCROLL FOR ANCHOR LINKS ═══
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // ═══ FORM VALIDATION ═══
        const contactForm = document.getElementById('contactForm');
        const formSuccess = document.getElementById('formSuccess');

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const requiredFields = this.querySelectorAll('[required]');

            requiredFields.forEach(field => {
                field.classList.remove('error');
                if (!field.value.trim()) {
                    field.classList.add('error');
                    isValid = false;
                }
            });

            // Validate email if provided
            const emailField = document.getElementById('email');
            if (emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
                emailField.classList.add('error');
                isValid = false;
            }

            if (isValid) {
                contactForm.style.display = 'none';
                formSuccess.classList.add('show');
            } else {
                // Scroll to first error
                const firstError = this.querySelector('.error');
                if (firstError) {
                    firstError.focus();
                }
            }
        });

        // Remove error state on input
        document.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(input => {
            input.addEventListener('input', () => {
                input.classList.remove('error');
            });
            input.addEventListener('change', () => {
                input.classList.remove('error');
            });
        });

        // ═══ LIGHTBOX ═══
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxClose = document.getElementById('lightboxClose');
        const galleryTiles = document.querySelectorAll('.gallery-tile');

        galleryTiles.forEach(tile => {
            tile.addEventListener('click', () => {
                const img = tile.querySelector('.gallery-img');
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        // ═══ SCROLL DOWN CHEVRON ═══
        document.querySelector('.scroll-down')?.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector('#services');
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });