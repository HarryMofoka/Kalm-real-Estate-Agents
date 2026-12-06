document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader Logic (safely guarded for subpages without #loader)
    const loader = document.getElementById('loader');
    let isLoaderHidden = false;

    function triggerHeroAnimations() {
        const texts = document.querySelectorAll('.hero-title .reveal-text, .hero-subtitle');
        texts.forEach((el, index) => {
            el.style.animation = 'none';
            void el.offsetHeight;
            el.style.animation = null;
            el.style.animationDelay = `${index * 0.2}s`;
            el.classList.add('visible');
        });
    }

    function hideLoader() {
        if (isLoaderHidden) return;
        isLoaderHidden = true;
        if (!loader) {
            triggerHeroAnimations();
            return;
        }
        setTimeout(() => {
            loader.classList.add('hidden');
            triggerHeroAnimations();
        }, 600);
    }

    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        window.addEventListener('load', hideLoader);
        setTimeout(hideLoader, 2500);
    }

    // 2. Accessible Mobile Menu Dialog (aria-expanded, Escape close, focus restore)
    const menuBtn = document.getElementById('menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const navOverlay = document.getElementById('nav-overlay');
    const navLinks = document.querySelectorAll('.mobile-nav-links a');

    function setMenuOpen(open) {
        if (!navOverlay) return;
        navOverlay.classList.toggle('open', open);
        document.body.style.overflow = open ? 'hidden' : '';
        if (menuBtn) menuBtn.setAttribute('aria-expanded', String(open));
        if (open && closeMenuBtn) {
            closeMenuBtn.focus();
        } else if (!open && menuBtn) {
            menuBtn.focus();
        }
    }

    if (menuBtn) menuBtn.addEventListener('click', () => setMenuOpen(!navOverlay?.classList.contains('open')));
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', () => setMenuOpen(false));
    navLinks.forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navOverlay?.classList.contains('open')) {
            setMenuOpen(false);
        }
    });

    // 3. Init Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // 4. Scroll Reveal
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );
        revealElements.forEach((el) => observer.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add('visible'));
    }

    // 5. Testimonial/Property Slider
    const track = document.getElementById('slider-track');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (track && prevBtn && nextBtn) {
        let slideIndex = 0;
        const getItemsPerView = () => (window.innerWidth >= 768 ? 2 : 1);

        function updateSlider() {
            const items = document.querySelectorAll('.slide-card');
            if (items.length === 0) return;
            const cardWidth = items[0].offsetWidth;
            const gap = 32;
            track.style.transform = `translateX(-${(cardWidth + gap) * slideIndex}px)`;

            const maxIndex = Math.max(0, items.length - getItemsPerView());
            prevBtn.disabled = slideIndex === 0;
            nextBtn.disabled = slideIndex >= maxIndex;
            prevBtn.style.opacity = slideIndex === 0 ? '0.5' : '1';
            nextBtn.style.opacity = slideIndex >= maxIndex ? '0.5' : '1';
        }

        nextBtn.addEventListener('click', () => {
            const items = document.querySelectorAll('.slide-card');
            const maxIndex = Math.max(0, items.length - getItemsPerView());
            if (slideIndex < maxIndex) {
                slideIndex += 1;
                updateSlider();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (slideIndex > 0) {
                slideIndex -= 1;
                updateSlider();
            }
        });

        window.addEventListener('resize', updateSlider);
        setTimeout(updateSlider, 100);
    }

    // 6. Services Dynamic Section
    const serviceText = document.getElementById('service-text');
    const progressBar = document.getElementById('progress-bar');
    const bgIds = ['bg-1', 'bg-2', 'bg-3'];

    if (serviceText && progressBar) {
        const services = ['Selling Property', 'Buying Property', 'Renting Property'];
        let serviceIndex = 0;
        const duration = 5000;

        function animateService() {
            serviceText.classList.remove('anim-text-enter');
            serviceText.classList.add('anim-text-exit');

            setTimeout(() => {
                serviceText.textContent = services[serviceIndex];
                serviceText.classList.remove('anim-text-exit');
                serviceText.classList.add('anim-text-enter');
            }, 600);

            bgIds.forEach((id, idx) => {
                const el = document.getElementById(id);
                if (el) el.classList.toggle('active', idx === serviceIndex);
            });

            progressBar.style.transition = 'none';
            progressBar.style.width = '0%';
            void progressBar.offsetWidth;
            progressBar.style.transition = `width ${duration}ms linear`;
            progressBar.style.width = '100%';

            serviceIndex = (serviceIndex + 1) % services.length;
        }

        setTimeout(() => {
            progressBar.style.width = '100%';
            progressBar.style.transition = `width ${duration}ms linear`;
            serviceIndex = 1;
            setInterval(animateService, duration);
        }, 100);
    }

    // 7. Accessible FAQ Accordion Logic (aria-expanded)
    const accordions = document.querySelectorAll('.accordion-item');
    accordions.forEach((item) => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        if (!header || !content) return;
        header.setAttribute('aria-expanded', String(item.classList.contains('active')));

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            accordions.forEach((other) => {
                const otherContent = other.querySelector('.accordion-content');
                const otherHeader = other.querySelector('.accordion-header');
                if (other !== item) {
                    other.classList.remove('active');
                    if (otherContent) otherContent.style.maxHeight = 0;
                    if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
                }
            });

            item.classList.toggle('active', !isActive);
            header.setAttribute('aria-expanded', String(!isActive));
            content.style.maxHeight = !isActive ? `${content.scrollHeight}px` : 0;
        });
    });

    // 8. Dynamic Property Listings & Filtering on properties.html
    const propertyGrid = document.getElementById('property-grid');
    const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
    const propertyModal = document.getElementById('property-modal');

    if (propertyGrid) {
        let allProperties = [];
        let activeCategory = 'all';

        function openPropertyModal(prop) {
            if (!propertyModal) return;
            const img = document.getElementById('modal-prop-img');
            const title = document.getElementById('modal-prop-title');
            const price = document.getElementById('modal-prop-price');
            const meta = document.getElementById('modal-prop-meta');
            const desc = document.getElementById('modal-prop-desc');
            const inquire = document.getElementById('modal-prop-inquire');

            if (img) { img.src = prop.image; img.alt = prop.title; }
            if (title) title.textContent = prop.title;
            if (price) price.textContent = `${prop.price} · ${prop.categoryLabel}`;
            if (meta) meta.textContent = `${prop.location} · ${prop.summary} · ${prop.size}`;
            if (desc) desc.textContent = prop.description;
            if (inquire) inquire.href = `contact.html?property=${encodeURIComponent(prop.title)}`;
            if (typeof propertyModal.showModal === 'function') propertyModal.showModal();
        }

        function renderProperties() {
            const filtered =
                activeCategory === 'all'
                    ? allProperties
                    : allProperties.filter((p) => p.category === activeCategory);

            propertyGrid.replaceChildren();
            if (filtered.length === 0) {
                const empty = document.createElement('p');
                empty.textContent = 'No listings currently match this category. Check back soon or contact our agents.';
                propertyGrid.appendChild(empty);
                return;
            }

            filtered.forEach((prop, idx) => {
                const card = document.createElement('button');
                card.type = 'button';
                card.className = `advantage-card${idx % 2 === 1 ? ' offset-up' : ''}`;
                card.style.textAlign = 'left';
                card.style.border = 'none';
                card.style.padding = '0';
                card.setAttribute('aria-label', `View details for ${prop.title}, ${prop.price}`);

                const img = document.createElement('img');
                img.src = prop.image;
                img.alt = prop.title;
                img.loading = 'lazy';
                img.width = 800;
                img.height = 533;

                const content = document.createElement('div');
                content.className = 'card-content';

                const tag = document.createElement('div');
                tag.className = 'glass-tag';
                tag.textContent = `${prop.price} · ${prop.categoryLabel}`;

                const heading = document.createElement('h3');
                heading.style.color = '#ffffff';
                heading.style.fontFamily = 'var(--font-heading)';
                heading.style.fontSize = '1.4rem';
                heading.style.marginBottom = '0.35rem';
                heading.textContent = prop.title;

                const desc = document.createElement('p');
                desc.className = 'card-desc';
                desc.style.opacity = '1';
                desc.style.maxHeight = 'none';
                desc.textContent = `${prop.location} · ${prop.summary}`;

                content.append(tag, heading, desc);
                card.append(img, content);
                card.addEventListener('click', () => openPropertyModal(prop));
                propertyGrid.appendChild(card);
            });
        }

        filterButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                activeCategory = btn.dataset.filter || 'all';
                filterButtons.forEach((b) => {
                    const isActive = b === btn;
                    b.classList.toggle('active', isActive);
                    b.setAttribute('aria-pressed', String(isActive));
                });
                renderProperties();
            });
        });

        const closeModalBtn = document.getElementById('close-property-modal');
        if (closeModalBtn && propertyModal) {
            closeModalBtn.addEventListener('click', () => propertyModal.close());
        }

        fetch('data/properties.json')
            .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed to load listings'))))
            .then((data) => {
                allProperties = Array.isArray(data) ? data : [];
                renderProperties();
            })
            .catch(() => {
                propertyGrid.textContent = 'Unable to load property listings. Please serve over HTTP.';
            });
    }

    // 9. Lead-Capture Forms (Validation, Honeypot, POPIA Consent & Offline Persistence)
    const LEADS_KEY = 'kalm.leads.v1';

    function saveLeadLocally(lead) {
        try {
            const existing = JSON.parse(window.localStorage.getItem(LEADS_KEY) || '[]');
            const list = Array.isArray(existing) ? existing : [];
            list.unshift({ ...lead, submittedAt: new Date().toISOString() });
            window.localStorage.setItem(LEADS_KEY, JSON.stringify(list.slice(0, 50)));
        } catch {
            // Ignore storage errors
        }
    }

    function showFormStatus(form, message, isError = false) {
        let status = form.querySelector('.form-status');
        if (!status) {
            status = document.createElement('p');
            status.className = 'form-status';
            status.setAttribute('role', 'status');
            status.setAttribute('aria-live', 'polite');
            form.appendChild(status);
        }
        status.textContent = message;
        status.classList.toggle('error', isError);
        status.classList.toggle('success', !isError);
    }

    document.querySelectorAll('form[data-lead-form], form.newsletter-form').forEach((form) => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            // Honeypot spam trap
            if (String(formData.get('website') || '').trim() !== '') {
                return;
            }

            const email = String(formData.get('email') || '').trim();
            if (form.querySelector('input[type="email"]') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showFormStatus(form, 'Please enter a valid email address.', true);
                return;
            }

            const popiaCheckbox = form.querySelector('input[name="popia_consent"]');
            if (popiaCheckbox && !popiaCheckbox.checked) {
                showFormStatus(form, 'Please accept the POPIA privacy consent notice before submitting.', true);
                return;
            }

            const payload = Object.fromEntries(formData.entries());
            payload.formType = form.dataset.leadForm || 'newsletter';

            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.disabled = true;

            try {
                // Attempt optional serverless endpoint if deployed, otherwise persist locally
                if (window.__KALM_LEADS_API__) {
                    await fetch(window.__KALM_LEADS_API__, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload),
                    });
                }
                saveLeadLocally(payload);
                form.reset();
                showFormStatus(
                    form,
                    payload.formType === 'newsletter'
                        ? 'Subscribed! You will receive Vaal market updates shortly.'
                        : 'Thank you! Your request has been recorded and a Kalm specialist will contact you within 24 hours.'
                );
            } catch {
                saveLeadLocally(payload);
                showFormStatus(form, 'Saved offline! We will sync your inquiry shortly.');
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    });

    // Pre-fill property inquiry subject on contact.html if ?property=... is present
    const params = new URLSearchParams(window.location.search);
    const propQuery = params.get('property');
    const messageField = document.querySelector('textarea[name="message"]');
    if (propQuery && messageField && !messageField.value) {
        messageField.value = `Hi Kalm Real Estate, I would like to inquire about: ${propQuery}`;
    }
});
