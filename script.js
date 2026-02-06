// ================================================================
// DR. HETAL BHAIDASNA — Premium Portfolio JavaScript
// Particle canvas, smooth counters, reveal animations
// ================================================================

class PortfolioApp {
    constructor() {
        this.init();
    }

    init() {
        this.ensureTopPosition();
        this.setupEventListeners();
        this.initParticleCanvas();
        this.initializeAnimations();
        this.initializeNavigation();
        this.initializeFormHandling();
        this.initCounterAnimation();
        this.showLoadingScreen();
    }

    ensureTopPosition() {
        if (window.scrollY !== 0) window.scrollTo(0, 0);
        window.addEventListener('beforeunload', () => window.scrollTo(0, 0));
    }

    // ─── Loading Screen ───
    showLoadingScreen() {
        const loadingScreen = document.createElement('div');
        loadingScreen.className = 'loading-screen';
        loadingScreen.style.cssText = `
            position: fixed; inset: 0; z-index: 99999;
            background: linear-gradient(135deg, #0f172a, #1e3a5f);
            display: flex; align-items: center; justify-content: center;
            transition: opacity 0.6s ease;
        `;
        loadingScreen.innerHTML = `
            <div style="text-align:center;color:#d4a574;">
                <div style="width:48px;height:48px;border:3px solid rgba(212,165,116,0.2);border-top-color:#d4a574;border-radius:50%;animation:spin 0.8s linear infinite;margin:0 auto 1.5rem;"></div>
                <div style="font-family:'Playfair Display',serif;font-size:1.4rem;font-weight:600;letter-spacing:1px;">Dr. Hetal Bhaidasna</div>
            </div>
        `;
        document.body.appendChild(loadingScreen);

        window.addEventListener('load', () => {
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    if (document.body.contains(loadingScreen)) {
                        document.body.removeChild(loadingScreen);
                    }
                }, 600);
            }, 600);
        });
    }

    // ─── Particle Canvas ───
    initParticleCanvas() {
        const canvas = document.getElementById('hero-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationId;
        let w, h;

        const resize = () => {
            w = canvas.width = canvas.offsetWidth;
            h = canvas.height = canvas.offsetHeight;
        };

        const createParticles = () => {
            particles = [];
            const count = Math.min(Math.floor((w * h) / 12000), 80);
            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    vx: (Math.random() - 0.5) * 0.4,
                    vy: (Math.random() - 0.5) * 0.4,
                    r: Math.random() * 2 + 0.5,
                    opacity: Math.random() * 0.4 + 0.1
                });
            }
        };

        const draw = () => {
            ctx.clearRect(0, 0, w, h);

            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 150) {
                        const alpha = (1 - dist / 150) * 0.12;
                        ctx.strokeStyle = `rgba(212, 165, 116, ${alpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            // Draw & update particles
            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212, 165, 116, ${p.opacity})`;
                ctx.fill();

                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > w) p.vx *= -1;
                if (p.y < 0 || p.y > h) p.vy *= -1;
            });

            animationId = requestAnimationFrame(draw);
        };

        resize();
        createParticles();
        draw();

        window.addEventListener('resize', () => {
            resize();
            createParticles();
        });

        // Pause when not visible
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                if (!animationId) draw();
            } else {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        }, { threshold: 0 });
        observer.observe(canvas);
    }

    // ─── Counter Animation ───
    initCounterAnimation() {
        const counters = document.querySelectorAll('.stat-number[data-target]');
        if (!counters.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.target);
                    const suffix = el.nextElementSibling;
                    const suffixText = suffix ? suffix.textContent : '';
                    const duration = 2000;
                    const start = performance.now();

                    const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

                    const animate = (now) => {
                        const elapsed = now - start;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = easeOutQuart(progress);
                        const current = Math.floor(eased * target);
                        el.textContent = current;

                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        } else {
                            el.textContent = target;
                        }
                    };

                    requestAnimationFrame(animate);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(c => observer.observe(c));
    }

    // ─── Navigation ───
    initializeNavigation() {
        this.setupMobileNavigation();
        this.setupSmoothScrolling();
        this.setupNavbarEffects();
        this.setupActiveNavLinks();
    }

    setupMobileNavigation() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        if (!hamburger || !navMenu) return;

        hamburger.addEventListener('click', () => {
            const isActive = hamburger.classList.contains('active');
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', !isActive);
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });

        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
    }

    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    setupNavbarEffects() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        let lastScrollY = window.scrollY;
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const currentScrollY = window.scrollY;

                    // Navbar scrolled state
                    if (currentScrollY > 50) {
                        navbar.classList.add('scrolled');
                        navbar.style.background = 'rgba(255, 255, 255, 0.97)';
                    } else {
                        navbar.classList.remove('scrolled');
                        navbar.style.background = 'rgba(255, 255, 255, 0.92)';
                    }

                    // Hide on scroll down (mobile)
                    if (window.innerWidth <= 768) {
                        if (currentScrollY > lastScrollY && currentScrollY > 100) {
                            navbar.style.transform = 'translateY(-100%)';
                        } else {
                            navbar.style.transform = 'translateY(0)';
                        }
                    } else {
                        navbar.style.transform = 'translateY(0)';
                    }

                    lastScrollY = currentScrollY;
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    setupActiveNavLinks() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const scrollY = window.pageYOffset;
                    sections.forEach(section => {
                        const top = section.offsetTop - 120;
                        const height = section.offsetHeight;
                        const id = section.getAttribute('id');

                        if (scrollY > top && scrollY <= top + height) {
                            navLinks.forEach(link => {
                                link.classList.remove('active');
                                if (link.getAttribute('href') === `#${id}`) {
                                    link.classList.add('active');
                                }
                            });
                        }
                    });
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    // ─── Animations ───
    initializeAnimations() {
        this.setupScrollReveal();
        this.setupTimelineAnimation();
        this.setupHoverEffects();
    }

    setupScrollReveal() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

        const elements = document.querySelectorAll(
            '.skill-category-card, .project-card, .stat, .about-text, .contact-info, ' +
            '.contact-form, .research-card, .achievement-card, .contribution-card, ' +
            '.grant-item, .sttp-card, .training-card, .content-card, .cert-card, ' +
            '.patent-item, .international-card, .professional-card'
        );

        elements.forEach((el, i) => {
            el.classList.add('animate-on-scroll');
            el.style.transitionDelay = `${Math.min(i * 0.06, 0.5)}s`;
            observer.observe(el);
        });

        // Section title reveal
        document.querySelectorAll('.section-title').forEach(title => {
            title.classList.add('animate-on-scroll');
            observer.observe(title);
        });
    }

    setupTimelineAnimation() {
        const items = document.querySelectorAll('.education-card, .experience-card');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        items.forEach((item, i) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            item.style.transition = `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.15}s`;
            observer.observe(item);
        });
    }

    setupHoverEffects() {
        // Magnetic effect on buttons
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const rect = btn.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position:absolute; width:${size}px; height:${size}px;
                    left:${x}px; top:${y}px; border-radius:50%;
                    background:rgba(255,255,255,0.25); transform:scale(0);
                    animation:ripple 0.6s linear; pointer-events:none;
                `;
                btn.style.position = 'relative';
                btn.style.overflow = 'hidden';
                btn.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
            });
        });

        // Logo hover
        const logo = document.querySelector('.nav-logo a');
        if (logo) {
            const icon = logo.querySelector('.logo-icon');
            if (icon) {
                logo.addEventListener('mouseenter', () => icon.style.transform = 'rotate(8deg) scale(1.05)');
                logo.addEventListener('mouseleave', () => icon.style.transform = 'rotate(0deg) scale(1)');
            }
        }
    }

    // ─── Form Handling ───
    initializeFormHandling() {
        const form = document.querySelector('.contact-form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmission(form);
        });

        form.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const name = field.name;
        let valid = true, msg = '';

        if (name === 'name') {
            if (!value) { valid = false; msg = 'Name is required'; }
            else if (value.length < 2) { valid = false; msg = 'Name must be at least 2 characters'; }
        } else if (name === 'email') {
            if (!value) { valid = false; msg = 'Email is required'; }
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) { valid = false; msg = 'Please enter a valid email'; }
        } else if (name === 'subject') {
            if (!value) { valid = false; msg = 'Subject is required'; }
        } else if (name === 'message') {
            if (!value) { valid = false; msg = 'Message is required'; }
            else if (value.length < 10) { valid = false; msg = 'Message must be at least 10 characters'; }
        }

        const group = field.closest('.form-group');
        let errEl = group.querySelector('.error-message');

        if (!valid) {
            field.style.borderColor = '#ef4444';
            if (!errEl) {
                errEl = document.createElement('div');
                errEl.className = 'error-message';
                errEl.style.cssText = 'color:#ef4444;font-size:0.85rem;margin-top:0.4rem;';
                group.appendChild(errEl);
            }
            errEl.textContent = msg;
        } else {
            field.style.borderColor = '#10b981';
            if (errEl) errEl.remove();
        }
        return valid;
    }

    clearFieldError(field) {
        const group = field.closest('.form-group');
        const errEl = group.querySelector('.error-message');
        if (errEl) errEl.remove();
        field.style.borderColor = '';
    }

    async handleFormSubmission(form) {
        const btn = form.querySelector('button[type="submit"]');
        const originalHTML = btn.innerHTML;
        const inputs = form.querySelectorAll('input, textarea');
        let valid = true;

        inputs.forEach(input => { if (!this.validateField(input)) valid = false; });
        if (!valid) { this.showToast('Please fix the errors before submitting', 'error'); return; }

        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';

        try {
            await new Promise(r => setTimeout(r, 2000));
            this.showToast('Thank you! I\'ll get back to you soon.', 'success');
            form.reset();
            inputs.forEach(input => this.clearFieldError(input));
        } catch {
            this.showToast('Error sending message. Please try again.', 'error');
        } finally {
            btn.disabled = false;
            btn.innerHTML = originalHTML;
        }
    }

    showToast(message, type = 'info') {
        const colors = { success: '#10b981', error: '#ef4444', info: '#1e3a5f' };
        const toast = document.createElement('div');
        toast.style.cssText = `
            position:fixed; top:24px; right:24px; z-index:99999;
            background:${colors[type]}; color:white; padding:1rem 1.5rem;
            border-radius:12px; box-shadow:0 10px 30px rgba(0,0,0,0.2);
            font-weight:500; max-width:380px;
            animation:slideIn 0.4s cubic-bezier(0.25,0.46,0.45,0.94);
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    // ─── Event Listeners ───
    setupEventListeners() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const hamburger = document.querySelector('.hamburger');
                const navMenu = document.querySelector('.nav-menu');
                if (hamburger && navMenu) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    hamburger.setAttribute('aria-expanded', 'false');
                    document.body.style.overflow = '';
                }
            }
        });

        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                if (window.innerWidth > 768) {
                    const hamburger = document.querySelector('.hamburger');
                    const navMenu = document.querySelector('.nav-menu');
                    if (hamburger && navMenu) {
                        hamburger.classList.remove('active');
                        navMenu.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                }
            }, 150);
        });

        this.addDynamicStyles();
    }

    addDynamicStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes spin { to { transform: rotate(360deg); } }
            @keyframes ripple { to { transform: scale(4); opacity: 0; } }
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            .navbar { transition: transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease; }
            .error-message { animation: fadeIn 0.3s ease; }
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(-8px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .nav-link:focus, .btn:focus, input:focus, textarea:focus {
                outline: 2px solid var(--accent);
                outline-offset: 2px;
            }
            .btn:disabled { opacity: 0.7; cursor: not-allowed; }
            .logo-icon { transition: transform 0.3s ease; }
        `;
        document.head.appendChild(style);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    window.scrollTo(0, 0);
    new PortfolioApp();
});

window.addEventListener('load', () => window.scrollTo(0, 0));
