/* ============================================
   HARLAGHAWURA FASHION HUB - JAVASCRIPT
   Interactivity & Dynamic Features
   ============================================ */

// ============================================
// 1. MOBILE MENU TOGGLE FUNCTIONALITY
// ============================================

/**
 * Toggles the mobile navigation menu
 * Adds/removes 'active' class to hamburger and nav menu
 */
function toggleMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

/**
 * Closes the mobile menu when a link is clicked
 */
function closeMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    // Remove active class from both elements
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

/**
 * Close menu when clicking on a navigation link
 */
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
});

// Add event listener to hamburger menu
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
});

// ============================================
// 2. STICKY NAVBAR ON SCROLL
// ============================================

/**
 * Updates navbar styling based on scroll position
 * Adds 'scrolled' class when user scrolls down
 */
function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Listen for scroll events
window.addEventListener('scroll', handleNavbarScroll, { passive: true });

// ============================================
// 3. SMOOTH SCROLLING FOR NAVIGATION LINKS
// ============================================

/**
 * Handles smooth scrolling to sections
 * Prevents default behavior and scrolls smoothly to target
 */
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (href === '#') return;

            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                e.preventDefault();
                
                const offsetTop = targetElement.offsetTop - 80; // Adjust for sticky navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ============================================
// 4. CONTACT FORM HANDLING
// ============================================

/**
 * Handles form submission
 * Validates input, prevents default submission, shows feedback
 */
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validate form fields
            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all fields!', 'error');
                return;
            }
            
            // Validate email format
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address!', 'error');
                return;
            }
            
            // Show success message
            showNotification('Thank you! Your message has been sent successfully. We will get back to you soon!', 'success');
            
            // Reset form
            contactForm.reset();
            
            // In a real application, you would send this data to a server here
            // Example:
            // fetch('/api/contact', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify({ name, email, subject, message })
            // });
        });
    }
});

/**
 * Validates email format using regex
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Shows notification messages to the user
 * @param {string} message - The message to display
 * @param {string} type - Type of notification ('success' or 'error')
 */
function showNotification(message, type = 'info') {
    // Create notification div
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles to notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: '9999',
        padding: '1.5rem 2rem',
        borderRadius: '8px',
        backgroundColor: type === 'success' ? '#4CAF50' : '#ff6b6b',
        color: 'white',
        boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
        fontSize: '1rem',
        maxWidth: '400px',
        wordWrap: 'break-word',
        animation: 'slideInRight 0.3s ease-out'
    });
    
    // Add animation keyframes if not already present
    if (!document.querySelector('style[data-notification]')) {
        const style = document.createElement('style');
        style.setAttribute('data-notification', 'true');
        style.textContent = `
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(50px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes slideOutRight {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(50px);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Add to document
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// ============================================
// 5. ACTIVE NAVIGATION STATE
// ============================================

/**
 * Updates active navigation link based on current section
 * Highlights the nav link for the current section in view
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Listen for scroll to update active nav
window.addEventListener('scroll', updateActiveNavLink, { passive: true });

// ============================================
// 6. LAZY LOADING FOR IMAGES (Performance)
// ============================================

/**
 * Implements lazy loading for images
 * Images are loaded only when they come into viewport
 */
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

document.addEventListener('DOMContentLoaded', initLazyLoading);

// ============================================
// 7. GALLERY HOVER EFFECTS
// ============================================

/**
 * Adds hover effects to gallery items
 * Enhances user interaction with gallery
 */
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
        
        item.addEventListener('click', function() {
            // In a real application, this could open a modal or full-size image
            console.log('Gallery item clicked');
        });
    });
});

// ============================================
// 8. SCROLL ANIMATIONS - FADE IN ON SCROLL
// ============================================

/**
 * Animates elements when they come into view
 * Uses Intersection Observer for performance
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all service cards, testimonial cards, etc.
    const elementsToAnimate = document.querySelectorAll(
        '.service-card, .testimonial-card, .gallery-item, .about-card'
    );
    
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

document.addEventListener('DOMContentLoaded', initScrollAnimations);

// ============================================
// 9. BACK TO TOP BUTTON
// ============================================

/**
 * Creates and manages a "Back to Top" button
 * Appears when user scrolls down and disappears at top
 */
function initBackToTopButton() {
    // Create button element
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'backToTop';
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.title = 'Back to Top';
    
    // Add styles
    Object.assign(backToTopBtn.style, {
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #8B4789, #6B3464)',
        color: 'white',
        border: 'none',
        cursor: 'pointer',
        fontSize: '1.2rem',
        zIndex: '999',
        opacity: '0',
        visibility: 'hidden',
        transition: 'all 0.3s ease',
        boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    });
    
    document.body.appendChild(backToTopBtn);
    
    // Show/hide button on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top on click
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    backToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    backToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
}

document.addEventListener('DOMContentLoaded', initBackToTopButton);

// ============================================
// 10. MOBILE MENU CLOSE ON CLICK OUTSIDE
// ============================================

/**
 * Closes mobile menu when clicking outside of it
 * Improves user experience on mobile devices
 */
document.addEventListener('DOMContentLoaded', function() {
    document.addEventListener('click', function(event) {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        
        const isClickInsideNav = navMenu && navMenu.contains(event.target);
        const isClickOnHamburger = hamburger && hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// ============================================
// 11. FORM INPUT VALIDATION
// ============================================

/**
 * Real-time form input validation
 * Provides instant feedback to users
 */
document.addEventListener('DOMContentLoaded', function() {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    
    // Validate name (alphabets and spaces only)
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            if (this.value.trim().length < 2) {
                this.style.borderColor = '#ff6b6b';
                showFieldError(this, 'Name must be at least 2 characters');
            } else {
                this.style.borderColor = '#4CAF50';
                clearFieldError(this);
            }
        });
    }
    
    // Validate email
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (!isValidEmail(this.value)) {
                this.style.borderColor = '#ff6b6b';
                showFieldError(this, 'Please enter a valid email');
            } else {
                this.style.borderColor = '#4CAF50';
                clearFieldError(this);
            }
        });
    }
    
    // Validate subject
    if (subjectInput) {
        subjectInput.addEventListener('blur', function() {
            if (this.value.trim().length < 3) {
                this.style.borderColor = '#ff6b6b';
                showFieldError(this, 'Subject must be at least 3 characters');
            } else {
                this.style.borderColor = '#4CAF50';
                clearFieldError(this);
            }
        });
    }
    
    // Validate message
    if (messageInput) {
        messageInput.addEventListener('blur', function() {
            if (this.value.trim().length < 10) {
                this.style.borderColor = '#ff6b6b';
                showFieldError(this, 'Message must be at least 10 characters');
            } else {
                this.style.borderColor = '#4CAF50';
                clearFieldError(this);
            }
        });
    }
});

/**
 * Shows error message beneath form field
 * @param {HTMLElement} field - The input field
 * @param {string} message - Error message to display
 */
function showFieldError(field, message) {
    // Remove existing error if present
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Create and add error element
    const errorDiv = document.createElement('small');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#ff6b6b';
    errorDiv.style.display = 'block';
    errorDiv.style.marginTop = '0.25rem';
    errorDiv.style.fontSize = '0.85rem';
    
    field.parentElement.appendChild(errorDiv);
}

/**
 * Clears error message from form field
 * @param {HTMLElement} field - The input field
 */
function clearFieldError(field) {
    const errorDiv = field.parentElement.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// ============================================
// 12. INITIALIZATION
// ============================================

/**
 * Document ready equivalent for modern JavaScript
 * Ensures all DOM is loaded before executing scripts
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Harlaghawura Fashion Hub - Website loaded successfully!');
    
    // Any additional initialization code can go here
});

// ============================================
// 13. SERVICE WORKER FOR OFFLINE SUPPORT (Optional)
// ============================================

/**
 * Register a service worker for offline support
 * This is optional but improves user experience on unreliable connections
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Service worker registration can be added here if needed
        // navigator.serviceWorker.register('sw.js');
    });
}

// ============================================
// 14. PERFORMANCE MONITORING
// ============================================

/**
 * Optional: Log performance metrics
 */
window.addEventListener('load', function() {
    if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time: ' + pageLoadTime + 'ms');
    }
});

// ============================================
// END OF JAVASCRIPT FILE
// ============================================
