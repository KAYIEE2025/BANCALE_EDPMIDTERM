// DOM Elements
const sidebar = document.getElementById('sidebar');
const hamburger = document.getElementById('hamburger');
const closeSidebar = document.getElementById('closeSidebar');
const overlay = document.getElementById('overlay');
const parallaxBg = document.getElementById('parallaxBg');
const featuredVideo = document.getElementById('featuredVideo');
const playPauseBtn = document.getElementById('playPauseBtn');
const muteBtn = document.getElementById('muteBtn');
const contactForm = document.getElementById('contactForm');
const projectCards = document.querySelectorAll('.project-card');
const revealElements = document.querySelectorAll('.reveal');
const navLinks = document.querySelectorAll('.nav-link');
const ctaButton = document.querySelector('.cta-button');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const heroTitle = document.getElementById('heroTitle');
const heroSubtitle = document.getElementById('heroSubtitle');
const floatingNav = document.getElementById('floatingNav');
const navDots = document.querySelectorAll('.nav-dot');
const particleCanvas = document.getElementById('particleCanvas');
const ctx = particleCanvas ? particleCanvas.getContext('2d') : null;

// State Management
let isSidebarOpen = false;
let currentSection = 0;
let isDarkTheme = false;
let particles = [];
let mouseX = 0;
let mouseY = 0;
const sections = ['hero', 'about', 'projects', 'video', 'skills', 'contact'];

// Initialize all event listeners
document.addEventListener('DOMContentLoaded', function() {
    initializeSidebarEvents();
    initializeParallax();
    initializeVideoEvents();
    initializeProjectHoverEffects();
    initializeKeyboardEvents();
    initializeScrollReveal();
    initializeContactForm();
    initializeSmoothScrolling();
    initializeThemeToggle();
    initializeTypingAnimation();
    initializeFloatingNav();
    initializeParticleEffect();
    initializeMagneticCursor();
    initializeGlitchEffect();
});

// Sidebar Navigation Events
function initializeSidebarEvents() {
    // Open sidebar
    hamburger.addEventListener('click', openSidebar);
    
    // Close sidebar
    closeSidebar.addEventListener('click', closeSidebarFunc);
    overlay.addEventListener('click', closeSidebarFunc);
    
    // Close sidebar when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
            closeSidebarFunc();
        });
    });
    
    // Handle window resize
    window.addEventListener('resize', handleResize);
}

function openSidebar() {
    sidebar.classList.add('active');
    overlay.classList.add('active');
    hamburger.classList.add('active');
    isSidebarOpen = true;
    document.body.style.overflow = 'hidden';
}

function closeSidebarFunc() {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    hamburger.classList.remove('active');
    isSidebarOpen = false;
    document.body.style.overflow = '';
}

function handleResize() {
    if (window.innerWidth > 768 && isSidebarOpen) {
        closeSidebarFunc();
    }
}

// Parallax Effect with Scroll Events
function initializeParallax() {
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        const yPos = -(scrolled * parallaxSpeed);
        
        parallaxBg.style.transform = `translateY(${yPos}px)`;
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

// Video Events with IntersectionObserver
function initializeVideoEvents() {
    // IntersectionObserver for auto play/pause
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                featuredVideo.play().catch(e => console.log('Auto-play prevented'));
                playPauseBtn.textContent = '⏸️ Pause';
            } else {
                featuredVideo.pause();
                playPauseBtn.textContent = '▶️ Play';
            }
        });
    }, {
        threshold: 0.5
    });
    
    videoObserver.observe(featuredVideo);
    
    // Play/Pause button
    playPauseBtn.addEventListener('click', toggleVideoPlayPause);
    
    // Mute/Unmute button
    muteBtn.addEventListener('click', toggleVideoMute);
    
    // Click on video to play/pause
    featuredVideo.addEventListener('click', toggleVideoPlayPause);
    
    // Video ended event
    featuredVideo.addEventListener('ended', () => {
        playPauseBtn.textContent = '▶️ Play';
    });
}

function toggleVideoPlayPause() {
    if (featuredVideo.paused) {
        featuredVideo.play();
        playPauseBtn.textContent = '⏸️ Pause';
    } else {
        featuredVideo.pause();
        playPauseBtn.textContent = '▶️ Play';
    }
}

function toggleVideoMute() {
    featuredVideo.muted = !featuredVideo.muted;
    muteBtn.textContent = featuredVideo.muted ? '🔇' : '🔊';
}

// Project Cards Hover Effects and Mouse Events
function initializeProjectHoverEffects() {
    projectCards.forEach((card, index) => {
        // Mouse enter event
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            
            // Add glow effect
            this.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.3)';
            
            // Reveal project details with animation
            const projectInfo = this.querySelector('.project-info');
            projectInfo.style.transform = 'translateY(-5px)';
        });
        
        // Mouse leave event
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            
            const projectInfo = this.querySelector('.project-info');
            projectInfo.style.transform = 'translateY(0)';
        });
        
        // Mouse move event for parallax-like effect
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        // Click event for project details
        card.addEventListener('click', function() {
            const projectId = this.dataset.project;
            showProjectDetails(projectId);
        });
    });
}

function showProjectDetails(projectId) {
    // Create a modal or expand the card with more details
    console.log(`Showing details for project ${projectId}`);
    
    // Add a simple animation to show selection
    event.currentTarget.style.animation = 'pulse 0.5s ease';
    setTimeout(() => {
        event.currentTarget.style.animation = '';
    }, 500);
}

// Keyboard Events
function initializeKeyboardEvents() {
    document.addEventListener('keydown', function(e) {
        // ESC key to close sidebar
        if (e.key === 'Escape' && isSidebarOpen) {
            closeSidebarFunc();
        }
        
        // Arrow keys for navigation
        if (!isSidebarOpen && !e.target.matches('input, textarea')) {
            switch(e.key) {
                case 'ArrowUp':
                    e.preventDefault();
                    navigateToPreviousSection();
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    navigateToNextSection();
                    break;
                case 'Home':
                    e.preventDefault();
                    scrollToSection('hero');
                    break;
                case 'End':
                    e.preventDefault();
                    scrollToSection('contact');
                    break;
            }
        }
    });
}

function navigateToPreviousSection() {
    currentSection = Math.max(0, currentSection - 1);
    scrollToSection(sections[currentSection]);
}

function navigateToNextSection() {
    currentSection = Math.min(sections.length - 1, currentSection + 1);
    scrollToSection(sections[currentSection]);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        
        // Update current section index
        currentSection = sections.indexOf(sectionId);
    }
}

// Scroll Reveal Animations
function initializeScrollReveal() {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Add staggered animation for multiple elements
                const delay = Array.from(entry.target.parentElement.children).indexOf(entry.target) * 100;
                entry.target.style.transitionDelay = `${delay}ms`;
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// Contact Form Events
function initializeContactForm() {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // Validate form
        if (validateForm(name, email, message)) {
            // Show success message
            showFormMessage('Message sent successfully!', 'success');
            
            // Reset form
            this.reset();
        }
    });
    
    // Add input focus effects
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
}

function validateForm(name, email, message) {
    if (!name || !email || !message) {
        showFormMessage('Please fill in all fields', 'error');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showFormMessage('Please enter a valid email', 'error');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormMessage(message, type) {
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        background: ${type === 'success' ? '#4caf50' : '#f44336'};
    `;
    
    document.body.appendChild(messageDiv);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 300);
    }, 3000);
}

// Smooth Scrolling for navigation links
function initializeSmoothScrolling() {
    // CTA Button
    ctaButton.addEventListener('click', () => {
        scrollToSection('about');
    });
    
    // Update current section on scroll
    window.addEventListener('scroll', updateCurrentSection);
}

function updateCurrentSection() {
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach((sectionId, index) => {
        const section = document.getElementById(sectionId);
        if (section) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                currentSection = index;
            }
        }
    });
}

// Additional utility functions
function addPulseAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Initialize additional animations
addPulseAnimation();

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Console log for debugging
console.log('Event-Driven Portfolio initialized successfully!');
console.log('Keyboard shortcuts: Arrow Up/Down for navigation, ESC to close sidebar');

// ===== NEW UNIQUE FEATURES =====

// Theme Toggle Functionality
function initializeThemeToggle() {
    themeToggle.addEventListener('click', toggleTheme);
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        enableDarkTheme();
    }
}

function toggleTheme() {
    isDarkTheme = !isDarkTheme;
    
    if (isDarkTheme) {
        enableDarkTheme();
    } else {
        enableLightTheme();
    }
    
    // Save preference
    localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
    
    // Add rotation animation
    themeToggle.style.transform = 'scale(1.1) rotate(360deg)';
    setTimeout(() => {
        themeToggle.style.transform = '';
    }, 300);
}

function enableDarkTheme() {
    document.body.classList.add('dark-theme');
    themeIcon.textContent = '☀️';
    isDarkTheme = true;
}

function enableLightTheme() {
    document.body.classList.remove('dark-theme');
    themeIcon.textContent = '🌙';
    isDarkTheme = false;
}

// Typing Animation for Hero Title
function initializeTypingAnimation() {
    const titleText = 'Welcome to My Portfolio';
    const subtitleText = 'Event-Driven Web Development';
    
    typeText(heroTitle, titleText, 100, () => {
        typeText(heroSubtitle, subtitleText, 50, null);
    });
}

function typeText(element, text, speed, callback) {
    let i = 0;
    element.textContent = '';
    element.classList.add('typing-text');
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            element.classList.remove('typing-text');
            if (callback) callback();
        }
    }
    
    type();
}

// Floating Navigation Dots
function initializeFloatingNav() {
    navDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            scrollToSection(sections[index]);
        });
    });
    
    // Update active dot on scroll
    window.addEventListener('scroll', updateActiveNavDot);
}

function updateActiveNavDot() {
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach((sectionId, index) => {
        const section = document.getElementById(sectionId);
        if (section) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navDots.forEach(dot => dot.classList.remove('active'));
                navDots[index].classList.add('active');
            }
        }
    });
}

// Particle Effect
function initializeParticleEffect() {
    if (!ctx) return;
    
    // Set canvas size
    function resizeCanvas() {
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Create particles
    for (let i = 0; i < 100; i++) {
        particles.push({
            x: Math.random() * particleCanvas.width,
            y: Math.random() * particleCanvas.height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.2
        });
    }
    
    // Mouse move effect
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    animateParticles();
}

function animateParticles() {
    ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    
    particles.forEach(particle => {
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Mouse interaction
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
            const force = (100 - distance) / 100;
            particle.x -= (dx / distance) * force * 2;
            particle.y -= (dy / distance) * force * 2;
        }
        
        // Wrap around edges
        if (particle.x < 0) particle.x = particleCanvas.width;
        if (particle.x > particleCanvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = particleCanvas.height;
        if (particle.y > particleCanvas.height) particle.y = 0;
        
        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
        ctx.fill();
    });
    
    // Draw connections
    particles.forEach((particle1, i) => {
        particles.slice(i + 1).forEach(particle2 => {
            const dx = particle1.x - particle2.x;
            const dy = particle1.y - particle2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
                ctx.beginPath();
                ctx.moveTo(particle1.x, particle1.y);
                ctx.lineTo(particle2.x, particle2.y);
                ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 150)})`;
                ctx.stroke();
            }
        });
    });
    
    requestAnimationFrame(animateParticles);
}

// Magnetic Cursor Effect
function initializeMagneticCursor() {
    const magneticElements = document.querySelectorAll('.cta-button, .theme-toggle, .nav-dot');
    
    magneticElements.forEach(element => {
        element.classList.add('magnetic-element');
        
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            element.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = '';
        });
    });
}

// Glitch Effect
function initializeGlitchEffect() {
    setInterval(() => {
        if (Math.random() > 0.95 && heroTitle) {
            heroTitle.classList.add('glitch');
            setTimeout(() => {
                heroTitle.classList.remove('glitch');
            }, 200);
        }
    }, 3000);
}

// Enhanced Sound Effects (Optional)
function playSound(type) {
    // Create audio context for sound effects
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    switch(type) {
        case 'click':
            oscillator.frequency.value = 800;
            gainNode.gain.value = 0.1;
            break;
        case 'hover':
            oscillator.frequency.value = 600;
            gainNode.gain.value = 0.05;
            break;
        case 'success':
            oscillator.frequency.value = 1000;
            gainNode.gain.value = 0.15;
            break;
    }
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Add sound effects to interactions
document.addEventListener('DOMContentLoaded', () => {
    // Add click sounds to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', () => playSound('click'));
    });
    
    // Add hover sounds to project cards
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => playSound('hover'));
    });
});