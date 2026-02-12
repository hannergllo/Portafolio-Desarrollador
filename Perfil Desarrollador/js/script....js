// ============================================
// ███████╗██╗   ██╗ █████╗ ██╗   ██╗███████╗
// ██╔════╝██║   ██║██╔══██╗██║   ██║██╔════╝
// █████╗  ██║   ██║███████║██║   ██║█████╗  
// ██╔══╝  ╚██╗ ██╔╝██╔══██║██║   ██║██╔══╝  
// ███████╗ ╚████╔╝ ██║  ██║╚██████╔╝███████╗
// ╚══════╝  ╚═══╝  ╚═╝  ╚═╝ ╚═════╝ ╚══════╝
// ============================================
//  ANIMACIONES SUAVES - MODO OSCURO/CLARO
//  Diseñado por: Hanner
//  Versión: 2.2.0 - LOGO CORREGIDO
// ============================================

(function() {
    'use strict';

    // ========================================
    // 1. CONFIGURACIÓN INICIAL
    // ========================================
    
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    
    if (window.location.hash) {
        history.replaceState(null, null, window.location.pathname);
    }

    // ========================================
    // 2. MODO OSCURO/CLARO (CON PERSISTENCIA)
    // ========================================
    
    class ThemeManager {
        constructor() {
            this.themeToggle = null;
            this.init();
        }
        
        init() {
            this.createToggleButton();
            this.loadTheme();
            this.addThemeStyles();
        }
        
        createToggleButton() {
            this.themeToggle = document.createElement('button');
            this.themeToggle.id = 'theme-toggle';
            this.themeToggle.className = 'theme-toggle-btn';
            this.themeToggle.setAttribute('aria-label', 'Cambiar tema');
            this.themeToggle.innerHTML = '🌙';
            document.body.appendChild(this.themeToggle);
            
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }
        
        addThemeStyles() {
            const style = document.createElement('style');
            style.textContent = `
                .theme-toggle-btn {
                    position: fixed;
                    bottom: 30px;
                    left: 30px;
                    width: 55px;
                    height: 55px;
                    border-radius: 50%;
                    background: var(--primary);
                    border: none;
                    color: white;
                    font-size: 1.8rem;
                    cursor: pointer;
                    z-index: 9999;
                    box-shadow: 0 0 25px rgba(139, 92, 246, 0.5);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    border: 2px solid rgba(255, 255, 255, 0.2);
                    backdrop-filter: blur(10px);
                }
                
                .theme-toggle-btn:hover {
                    transform: scale(1.1) rotate(12deg);
                    box-shadow: 0 0 35px rgba(139, 92, 246, 0.8);
                }
                
                /* ===== MODO CLARO ===== */
                body.light-mode {
                    --bg: #f8fafc;
                    --text: #0f172a;
                    --muted: #475569;
                    --card: rgba(0, 0, 0, 0.02);
                    --card-hover: rgba(139, 92, 246, 0.05);
                    --border: rgba(0, 0, 0, 0.08);
                    background: radial-gradient(circle at top, #f1f5f9, #e2e8f0 80%);
                }
                
                /* 🔥 CORREGIDO: Logo HANNER en modo claro */
                body.light-mode .button {
                    -webkit-text-stroke: 1px rgba(0, 0, 0, 0.25) !important;
                    color: transparent !important;
                }
                
                body.light-mode .button .hover-text {
                    -webkit-text-stroke: 1px var(--primary) !important;
                    color: var(--primary) !important;
                }
                
                body.light-mode .actual-text {
                    color: transparent !important;
                }
                
                /* 🔥 CORREGIDO: Menú de navegación en modo claro */
                body.light-mode .menu-navegacion a {
                    color: #475569 !important;
                }
                
                body.light-mode .menu-navegacion a:hover {
                    color: var(--primary) !important;
                }
                
                body.light-mode .menu-navegacion a::after {
                    background: var(--primary) !important;
                }
                
                body.light-mode .header-principal {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(12px);
                    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
                    box-shadow: 0 0 25px rgba(139, 92, 246, 0.1);
                }
                
                body.light-mode .skill {
                    background-color: white;
                    color: #0f172a;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
                }
                
                body.light-mode .project-card {
                    background-color: white;
                    border: 1px solid rgba(0, 0, 0, 0.08);
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
                }
                
                body.light-mode .project-card p {
                    color: #334155;
                }
                
                body.light-mode .card1,
                body.light-mode .card2,
                body.light-mode .card3,
                body.light-mode .card4 {
                    background: white;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
                }
                
                body.light-mode .card1 .instagram,
                body.light-mode .card2 .twitter,
                body.light-mode .card3 .github,
                body.light-mode .card4 .discord {
                    fill: #334155;
                }
                
                body.light-mode .card1:hover .instagram,
                body.light-mode .card2:hover .twitter,
                body.light-mode .card3:hover .github,
                body.light-mode .card4:hover .discord {
                    fill: white;
                }
                
                body.light-mode footer {
                    color: #475569;
                    border-top: 1px solid rgba(0, 0, 0, 0.08);
                }
                
                body.light-mode .section-title {
                    background: linear-gradient(90deg, #0f172a, var(--primary), #0f172a);
                    background-size: 200% auto;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                
                body.light-mode .hero span {
                    color: var(--primary);
                }
                
                body.light-mode .buttons a:not(.ver-proyectos) {
                    border: 1px solid rgba(0, 0, 0, 0.08);
                    color: #0f172a;
                }
                
                body.light-mode .buttons a:not(.ver-proyectos):hover {
                    background: var(--primary);
                    color: white;
                }
                
                /* Responsive para móvil */
                @media (max-width: 768px) {
                    .theme-toggle-btn {
                        bottom: 20px;
                        left: 20px;
                        width: 45px;
                        height: 45px;
                        font-size: 1.5rem;
                    }
                    
                    body.light-mode .menu-navegacion {
                        background: rgba(255, 255, 255, 0.98);
                    }
                    
                    body.light-mode .menu-navegacion a {
                        border-bottom: 1px solid rgba(0, 0, 0, 0.05);
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        loadTheme() {
            const savedTheme = localStorage.getItem('theme');
            
            if (savedTheme === 'light') {
                document.body.classList.add('light-mode');
                this.themeToggle.innerHTML = '☀️';
            } else if (savedTheme === 'dark') {
                document.body.classList.remove('light-mode');
                this.themeToggle.innerHTML = '🌙';
            } else {
                if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
                    document.body.classList.add('light-mode');
                    this.themeToggle.innerHTML = '☀️';
                    localStorage.setItem('theme', 'light');
                } else {
                    this.themeToggle.innerHTML = '🌙';
                }
            }
        }
        
        toggleTheme() {
            if (document.body.classList.contains('light-mode')) {
                document.body.classList.remove('light-mode');
                this.themeToggle.innerHTML = '🌙';
                localStorage.setItem('theme', 'dark');
            } else {
                document.body.classList.add('light-mode');
                this.themeToggle.innerHTML = '☀️';
                localStorage.setItem('theme', 'light');
            }
            
            this.themeToggle.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.themeToggle.style.transform = 'scale(1)';
            }, 200);
        }
    }

    // ========================================
    // 3. SCROLL SUAVE PERFECTO (SIN SALTOS)
    // ========================================
    
    class SmoothScroll {
        constructor() {
            this.init();
        }
        
        init() {
            document.querySelectorAll('a[href^="#"]:not([href="#"]), .ver-proyectos, .contactar, .menu-navegacion a').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    let targetId = null;
                    
                    if (link.getAttribute('href')?.startsWith('#')) {
                        targetId = link.getAttribute('href').substring(1);
                    } else if (link.classList.contains('ver-proyectos')) {
                        targetId = 'projects';
                    } else if (link.classList.contains('contactar')) {
                        targetId = 'contact';
                    } else if (link.closest('.menu-navegacion')) {
                        const href = link.getAttribute('href');
                        if (href && href.startsWith('#')) {
                            targetId = href.substring(1);
                        }
                    }
                    
                    if (targetId) {
                        const targetElement = document.getElementById(targetId);
                        if (targetElement) {
                            const menuToggle = document.getElementById('menu-toggle');
                            if (menuToggle) menuToggle.checked = false;
                            
                            this.scrollToElement(targetElement);
                        }
                    }
                });
            });
        }
        
        scrollToElement(element) {
            const headerHeight = document.querySelector('.header-principal')?.offsetHeight || 80;
            const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            const duration = 1000;
            let startTime = null;
            
            const animation = (currentTime) => {
                if (startTime === null) startTime = currentTime;
                const timeElapsed = currentTime - startTime;
                const progress = Math.min(timeElapsed / duration, 1);
                
                const ease = progress < 0.5 
                    ? 4 * progress * progress * progress 
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
                
                window.scrollTo(0, startPosition + distance * ease);
                
                if (timeElapsed < duration) {
                    requestAnimationFrame(animation);
                } else {
                    history.pushState(null, null, window.location.pathname);
                }
            };
            
            requestAnimationFrame(animation);
        }
    }

    // ========================================
    // 4. REVEAL ANIMATIONS
    // ========================================
    
    class RevealAnimations {
        constructor() {
            this.revealElements = document.querySelectorAll('section, .skill, .project-card, .card1, .card2, .card3, .card4');
            this.init();
        }
        
        init() {
            if (this.revealElements.length === 0) return;
            
            this.revealElements.forEach(el => {
                el.classList.add('reveal');
                el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            });
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add('revealed');
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                        }, index * 100);
                        
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });
            
            this.revealElements.forEach(el => observer.observe(el));
        }
    }

    // ========================================
    // 5. PARTÍCULAS FLOTANTES
    // ========================================
    
    class ParticlesSystem {
        constructor() {
            if (window.innerWidth < 768) return;
            this.canvas = null;
            this.ctx = null;
            this.particles = [];
            this.mouseX = 0;
            this.mouseY = 0;
            this.init();
        }
        
        init() {
            this.canvas = document.createElement('canvas');
            this.canvas.id = 'particles-canvas';
            this.canvas.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 1;
                opacity: 0.5;
            `;
            document.body.insertBefore(this.canvas, document.body.firstChild);
            
            this.ctx = this.canvas.getContext('2d');
            this.resize();
            this.createParticles();
            this.animate();
            
            window.addEventListener('resize', () => this.resize());
            document.addEventListener('mousemove', (e) => {
                this.mouseX = e.clientX;
                this.mouseY = e.clientY;
            });
        }
        
        resize() {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }
        
        createParticles() {
            const count = Math.min(40, Math.floor(window.innerWidth / 30));
            
            for (let i = 0; i < count; i++) {
                this.particles.push({
                    x: Math.random() * this.canvas.width,
                    y: Math.random() * this.canvas.height,
                    vx: (Math.random() - 0.5) * 0.2,
                    vy: (Math.random() - 0.5) * 0.2,
                    radius: Math.random() * 2 + 0.5,
                    opacity: Math.random() * 0.3 + 0.1
                });
            }
        }
        
        animate() {
            if (!this.ctx) return;
            
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            
            this.particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                
                if (p.x < 0 || p.x > this.canvas.width) p.vx *= -0.9;
                if (p.y < 0 || p.y > this.canvas.height) p.vy *= -0.9;
                
                const dx = this.mouseX - p.x;
                const dy = this.mouseY - p.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    p.x -= dx * 0.005;
                    p.y -= dy * 0.005;
                }
                
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                this.ctx.fillStyle = `rgba(139, 92, 246, ${p.opacity})`;
                this.ctx.fill();
            });
            
            requestAnimationFrame(() => this.animate());
        }
    }

    // ========================================
    // 6. CURSOR PERSONALIZADO
    // ========================================
    
    class CustomCursor {
        constructor() {
            if (window.innerWidth < 768) return;
            this.init();
        }
        
        init() {
            this.cursor = document.createElement('div');
            this.cursor.className = 'custom-cursor';
            this.follower = document.createElement('div');
            this.follower.className = 'cursor-follower';
            
            document.body.appendChild(this.cursor);
            document.body.appendChild(this.follower);
            
            this.cursorX = 0;
            this.cursorY = 0;
            this.followerX = 0;
            this.followerY = 0;
            
            document.addEventListener('mousemove', (e) => {
                this.cursorX = e.clientX;
                this.cursorY = e.clientY;
            });
            
            this.animate();
            this.addHoverEffects();
        }
        
        animate() {
            this.cursor.style.left = this.cursorX + 'px';
            this.cursor.style.top = this.cursorY + 'px';
            
            this.followerX += (this.cursorX - this.followerX) * 0.12;
            this.followerY += (this.cursorY - this.followerY) * 0.12;
            
            this.follower.style.left = this.followerX + 'px';
            this.follower.style.top = this.followerY + 'px';
            
            requestAnimationFrame(() => this.animate());
        }
        
        addHoverEffects() {
            document.querySelectorAll('a, button, .skill, .project-card, .card1, .card2, .card3, .card4, .ver-proyectos, .contactar').forEach(el => {
                el.addEventListener('mouseenter', () => {
                    this.cursor.classList.add('cursor-hover');
                    this.follower.classList.add('cursor-hover');
                });
                
                el.addEventListener('mouseleave', () => {
                    this.cursor.classList.remove('cursor-hover');
                    this.follower.classList.remove('cursor-hover');
                });
            });
        }
    }

    // ========================================
    // 7. EFECTO TYPEWRITER
    // ========================================
    
    class TypeWriter {
        constructor() {
            this.element = document.querySelector('.hero h2');
            if (!this.element) return;
            this.init();
        }
        
        init() {
            const originalText = this.element.innerHTML;
            this.element.innerHTML = '';
            this.element.style.opacity = '1';
            
            let charIndex = 0;
            let currentHTML = '';
            
            const type = () => {
                if (charIndex < originalText.length) {
                    currentHTML += originalText.charAt(charIndex);
                    this.element.innerHTML = currentHTML;
                    charIndex++;
                    
                    const speed = originalText.charAt(charIndex) === '<' ? 0 : Math.random() * 60 + 40;
                    setTimeout(type, speed);
                } else {
                    this.element.classList.add('typing-complete');
                    setTimeout(() => {
                        this.element.style.animation = 'none';
                    }, 500);
                }
            };
            
            setTimeout(type, 500);
        }
    }

    // ========================================
    // 8. EFECTO GLITCH (COMO LO TENÍAS)
    // ========================================
    
    class GlitchEffect {
        constructor() {
            this.logo = document.querySelector('.button');
            if (!this.logo) return;
            this.init();
        }
        
        init() {
            setInterval(() => {
                if (Math.random() > 0.95) {
                    this.logo.classList.add('glitch');
                    setTimeout(() => this.logo.classList.remove('glitch'), 200);
                }
            }, 3000);
            
            const hoverText = this.logo.querySelector('.hover-text');
            if (hoverText) {
                hoverText.setAttribute('data-text', 'Hanner');
            }
        }
    }

    // ========================================
    // 9. HOVER 3D SUAVE
    // ========================================
    
    class Hover3D {
        constructor() {
            if (window.innerWidth < 768) return;
            this.init();
        }
        
        init() {
            document.querySelectorAll('.skill, .project-card').forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    
                    const rotateX = (y - centerY) / 20;
                    const rotateY = (centerX - x) / 20;
                    
                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                    card.style.transition = 'transform 0.1s ease';
                });
                
                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
                    card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
                });
            });
        }
    }

    // ========================================
    // 10. ACTIVE NAVIGATION
    // ========================================
    
    class ActiveNavigation {
        constructor() {
            this.sections = document.querySelectorAll('section[id]');
            this.navLinks = document.querySelectorAll('.menu-navegacion a');
            this.init();
        }
        
        init() {
            if (this.sections.length === 0 || this.navLinks.length === 0) return;
            
            window.addEventListener('scroll', () => {
                this.highlight();
            }, { passive: true });
            
            setTimeout(() => this.highlight(), 100);
        }
        
        highlight() {
            const scrollY = window.pageYOffset;
            const headerHeight = document.querySelector('.header-principal')?.offsetHeight || 80;
            
            this.sections.forEach(section => {
                const sectionTop = section.offsetTop - headerHeight - 50;
                const sectionBottom = sectionTop + section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollY >= sectionTop && scrollY < sectionBottom) {
                    this.navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }
    }

    // ========================================
    // 11. SHAKE ANIMATION
    // ========================================
    
    class ShakeAnimation {
        constructor() {
            setTimeout(() => {
                document.querySelectorAll('.buttons a, .buttons button').forEach((btn, index) => {
                    setTimeout(() => {
                        btn.classList.add('shake-animation');
                        setTimeout(() => btn.classList.remove('shake-animation'), 500);
                    }, index * 200);
                });
            }, 2000);
        }
    }

    // ========================================
    // 12. INIT TODO
    // ========================================
    
    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                new ThemeManager();
                new SmoothScroll();
                new RevealAnimations();
                new ParticlesSystem();
                new CustomCursor();
                new TypeWriter();
                new GlitchEffect();
                new Hover3D();
                new ActiveNavigation();
                new ShakeAnimation();
            });
        } else {
            new ThemeManager();
            new SmoothScroll();
            new RevealAnimations();
            new ParticlesSystem();
            new CustomCursor();
            new TypeWriter();
            new GlitchEffect();
            new Hover3D();
            new ActiveNavigation();
            new ShakeAnimation();
        }
    }
    
    init();

})();

console.log('✨ Modo oscuro/claro CORREGIDO + animaciones suaves cargadas');