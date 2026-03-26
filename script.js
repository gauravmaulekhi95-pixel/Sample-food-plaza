// ==========================================
// 1. Luxury Preloader
// ==========================================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Artificial delay of 800ms to show off the premium loader
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 800); 
    }
});

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 2. Force Scroll to Top on Page Load & Clear Hash
    // ==========================================
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (window.location.hash) window.history.replaceState(null, null, window.location.pathname);
    window.scrollTo(0, 0);
    setTimeout(() => window.scrollTo(0, 0), 10);

    // ==========================================
    // 3. Mobile Navbar Toggle
    // ==========================================
    const navbar = document.querySelector('.navbar');
    let menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (!menuToggle) {
        menuToggle = document.createElement('div');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        menuToggle.style.color = 'var(--gold-primary)';
        menuToggle.style.fontSize = '1.8rem';
        menuToggle.style.cursor = 'pointer';
        menuToggle.style.display = window.innerWidth <= 900 ? 'block' : 'none';
        navbar.insertBefore(menuToggle, navLinks);
        
        window.addEventListener('resize', () => {
            menuToggle.style.display = window.innerWidth <= 900 ? 'block' : 'none';
            if (window.innerWidth > 900) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'row';
                navLinks.style.position = 'static';
                navLinks.style.background = 'transparent';
                navLinks.style.padding = '0';
                navLinks.style.borderBottom = 'none';
            } else {
                navLinks.style.display = 'none';
            }
        });
    }

    menuToggle.addEventListener('click', () => {
        const isShowing = navLinks.style.display === 'flex';
        if (isShowing) {
            navLinks.style.display = 'none';
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(10, 10, 10, 0.95)';
            navLinks.style.padding = '2rem 5%';
            navLinks.style.borderBottom = '1px solid var(--gold-primary)';
            menuToggle.innerHTML = '<i class="fas fa-times"></i>';
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 900) {
                navLinks.style.display = 'none';
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });

    // ==========================================
    // 4. Smooth Scrolling Navigation
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ==========================================
    // 5. Scroll Reveal Animations
    // ==========================================
    const elementsToReveal = document.querySelectorAll('.menu-card, .about-container, .contact-container, .section-title, .menu-filters');
    elementsToReveal.forEach((el, index) => {
        if (!el.classList.contains('reveal')) {
            el.classList.add('reveal');
        }
        if(el.classList.contains('menu-card')) {
            el.style.transitionDelay = `${(index % 3) * 0.15}s`;
        }
    });

    const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // ==========================================
    // 6. Menu Interactions: Dynamic Filtering
    // ==========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuCards.forEach(card => {
                // If the filter is 'all' or matches the card's category
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    // slight delay to allow display:block to apply before animating opacity
                    setTimeout(() => {
                        card.classList.remove('fade-out');
                    }, 50);
                } else {
                    card.classList.add('fade-out');
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 400); // Matches CSS transition duration
                }
            });
            
            // Re-trigger scroll reveal for newly shown items to ensure they stay visible
            setTimeout(() => {
                menuCards.forEach(card => {
                    if(card.style.display === 'block') card.classList.add('active');
                });
            }, 600);
        });
    });


    // ==========================================
    // 7. Button Click Ripple Effect
    // ==========================================
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
                // let smooth scroll handle it
            } else if (this.type !== 'submit') {
                e.preventDefault();
            }
            
            const rect = e.target.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.background = 'rgba(255, 255, 255, 0.4)';
            ripple.style.width = '100px';
            ripple.style.height = '100px';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'translate(-50%, -50%) scale(0)';
            ripple.style.animation = 'ripple-effect 0.6s linear';
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.style.pointerEvents = 'none';
            
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    const rippleStyle = document.createElement('style');
    rippleStyle.innerHTML = `
        @keyframes ripple-effect {
            to { transform: translate(-50%, -50%) scale(3); opacity: 0; }
        }
    `;
    document.head.appendChild(rippleStyle);

    // ==========================================
    // 8. Real Form Submission with PHP Backend
    // ==========================================
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            try {
                const formData = new FormData(form);
                const response = await fetch(form.getAttribute('action'), {
                    method: 'POST',
                    body: formData
                });
                
                let result;
                try {
                    result = await response.json();
                } catch(parseErr) {
                    result = { status: 'error', message: 'Failed to process server response.' };
                }
                
                // Create sleek popup
                const popup = document.createElement('div');
                popup.style.position = 'fixed';
                popup.style.top = '50%';
                popup.style.left = '50%';
                popup.style.transform = 'translate(-50%, -50%) scale(0.5)';
                popup.style.background = 'var(--black-card)';
                popup.style.color = 'var(--white-text)';
                popup.style.padding = '3rem';
                popup.style.borderRadius = '8px';
                popup.style.boxShadow = '0 15px 40px rgba(0,0,0,0.8)';
                popup.style.border = '1px solid var(--gold-primary)';
                popup.style.zIndex = '9999';
                popup.style.textAlign = 'center';
                popup.style.opacity = '0';
                popup.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                
                const isSuccess = result.status === 'success';
                const iconClass = isSuccess ? 'fa-check-circle' : 'fa-exclamation-triangle';
                const iconColor = isSuccess ? 'var(--gold-primary)' : '#ff4d4d';
                const titleText = isSuccess ? 'Request Sent!' : 'Oops!';
                const msgText = result.message || 'Something went wrong.';

                popup.innerHTML = `
                    <i class="fas ${iconClass}" style="font-size: 4rem; color: ${iconColor}; margin-bottom: 1rem;"></i>
                    <h3 style="font-family: var(--font-heading); font-size: 2rem; margin-bottom: 0.5rem; color: var(--white-text);">${titleText}</h3>
                    <p style="color: var(--gray-text); font-size: 1.1rem; margin-bottom: 2rem;">${msgText}</p>
                    <button class="btn close-popup" style="padding: 0.8rem 2.5rem; width: auto;">Close</button>
                `;
                
                // Create background overlay
                const overlay = document.createElement('div');
                overlay.style.position = 'fixed';
                overlay.style.top = '0';
                overlay.style.left = '0';
                overlay.style.width = '100%';
                overlay.style.height = '100%';
                overlay.style.background = 'rgba(0,0,0,0.85)';
                overlay.style.backdropFilter = 'blur(5px)';
                overlay.style.zIndex = '9998';
                overlay.style.opacity = '0';
                overlay.style.transition = 'opacity 0.4s ease';
                
                document.body.appendChild(overlay);
                document.body.appendChild(popup);
                
                // Play Animation In
                setTimeout(() => {
                    overlay.style.opacity = '1';
                    popup.style.opacity = '1';
                    popup.style.transform = 'translate(-50%, -50%) scale(1)';
                }, 50);
                
                if (isSuccess) form.reset();
                
                // Close logic
                const closeBtn = popup.querySelector('.close-popup');
                const closeFn = () => {
                    overlay.style.opacity = '0';
                    popup.style.opacity = '0';
                    popup.style.transform = 'translate(-50%, -50%) scale(0.8)';
                    setTimeout(() => { overlay.remove(); popup.remove(); }, 400);
                };
                
                closeBtn.addEventListener('click', closeFn);
                overlay.addEventListener('click', closeFn);

            } catch (err) {
                alert('An error occurred while sending your request. Please try again later.');
            } finally {
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
});
