// Contact Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const testBtn = document.getElementById('testBtn');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        // Test button functionality
        if (testBtn) {
            testBtn.addEventListener('click', function() {
                // Fill form with test data
                contactForm.querySelector('input[name="name"]').value = 'Test User';
                contactForm.querySelector('input[name="email"]').value = 'test@example.com';
                contactForm.querySelector('input[name="user_subject"]').value = 'Test Message';
                contactForm.querySelector('textarea[name="message"]').value = 'This is a test message to verify the form is working correctly.';
                
                showMessage('Test data filled! Now click "Send Message" to test the form.', 'info');
            });
        }

        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Simple validation - just check if fields have some content
            const name = contactForm.querySelector('input[name="name"]').value.trim();
            const email = contactForm.querySelector('input[name="email"]').value.trim();
            const userSubject = contactForm.querySelector('input[name="user_subject"]').value.trim();
            const message = contactForm.querySelector('textarea[name="message"]').value.trim();
            
            // Basic check - if any field is completely empty, show gentle reminder
            if (!name || !email || !userSubject || !message) {
                showMessage('Please fill in all fields before sending.', 'info');
                return;
            }
            
            // Show loading state
            setLoadingState(true);
            showMessage('Sending your message...', 'loading');
            
            try {
                // Create FormData with all the required fields
                const formData = new FormData();
                formData.append('access_key', '0a1c1bfe-28b3-4c8d-bc53-6d35849b7a5a');
                formData.append('subject', `New Contact Form: ${userSubject}`);
                formData.append('from_name', 'Portfolio Contact Form');
                formData.append('replyto', 'webmahendarkumar@gmail.com   ');
                formData.append('redirect', 'https://web3forms.com/success');
                formData.append('template', 'table');
                formData.append('bot', ''); // Honeypot
                formData.append('name', name);
                formData.append('email', email);
                formData.append('user_subject', userSubject);
                formData.append('message', message);
                
                // Submit form to Web3Forms
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();
                
                if (response.status === 200 && result.success) {
                    // Success
                    showMessage('Thank you! Your message has been sent successfully. I will get back to you soon.', 'success');
                    contactForm.reset();
                } else {
                    // Error from Web3Forms
                    showMessage('Sorry, there was an error sending your message. Please try again later.', 'info');
                    console.error('Web3Forms Error:', result);
                }
            } catch (error) {
                // Network or other errors
                showMessage('Sorry, there was an error sending your message. Please check your internet connection and try again.', 'info');
                console.error('Form submission error:', error);
            } finally {
                // Reset loading state
                setLoadingState(false);
            }
        });
    }
    
    // Function to show messages
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form__message ${type}`;
        formMessage.style.display = 'block';
        
        // Auto-hide all messages after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
    
    // Function to set loading state
    function setLoadingState(loading) {
        if (loading) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
        } else {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        }
    }
});

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Resume functionality
function openResume() {
    window.open('resume-print.html', '_blank');
}

// Download resume functionality
function downloadResume() {
    window.open('resume-print.html?print=true', '_blank');
}

// Email functionality
function sendEmail() {
    const email = 'webmahendarkumar@gmail.com';
    const subject = 'Portfolio Inquiry';
    const body = `Hi Mahendar,

I'd like to discuss a project with you.

Best regards,`;
    
    // Create Gmail compose URL (this will redirect to Gmail specifically)
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Try to open Gmail compose page
    try {
        window.open(gmailUrl, '_blank');
    } catch (error) {
        console.log('Gmail open failed:', error);
        
        // Fallback: try mailto link
        const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
        try {
            const link = document.createElement('a');
            link.href = mailtoUrl;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            
            setTimeout(() => {
                if (document.body.contains(link)) {
                    document.body.removeChild(link);
                }
            }, 1000);
        } catch (error2) {
            console.log('Mailto fallback failed:', error2);
            
            // Final fallback: copy email to clipboard
            if (navigator.clipboard) {
                navigator.clipboard.writeText(email).then(() => {
                    alert('Email copied to clipboard! Please paste it in your email client.\n\nEmail: ' + email);
                }).catch(() => {
                    alert('Please send an email to: ' + email + '\n\nSubject: Portfolio Inquiry');
                });
            } else {
                alert('Please send an email to: ' + email + '\n\nSubject: Portfolio Inquiry');
            }
        }
    }
}

// Button functionality for home section
document.addEventListener('DOMContentLoaded', function() {
    // Hire Me button - scroll to contact section
    const hireMeBtn = document.querySelector('.hire__me');
    if (hireMeBtn) {
        hireMeBtn.addEventListener('click', function() {
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                const navHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = contactSection.offsetTop - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Portfolio button - scroll to portfolio section
    const portfolioBtn = document.querySelector('.portfolio');
    if (portfolioBtn) {
        portfolioBtn.addEventListener('click', function() {
            const portfolioSection = document.querySelector('#portfolio');
            if (portfolioSection) {
                const navHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = portfolioSection.offsetTop - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // View My Resume button in home section
    const viewResumeBtn = document.querySelector('.view__resume');
    if (viewResumeBtn) {
        viewResumeBtn.addEventListener('click', function() {
            openResume();
        });
    }
});

// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const checkbox = document.getElementById('check');
    const navLinks = document.querySelectorAll('nav ul li a');
    
    // Close mobile menu when a navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Uncheck the checkbox to close the mobile menu
            checkbox.checked = false;
        });
    });
    
    // Close mobile menu when clicking outside the menu
    document.addEventListener('click', function(event) {
        const nav = document.querySelector('nav');
        const checkbox = document.getElementById('check');
        
        // If menu is open and click is outside nav
        if (checkbox.checked && !nav.contains(event.target)) {
            checkbox.checked = false;
        }
    });
});

// Add scroll effect to navigation
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        nav.style.backdropFilter = 'blur(10px)';
    } else {
        nav.style.backgroundColor = '#ffffff';
        nav.style.backdropFilter = 'none';
    }
});

// Portfolio Tab Switching Functionality
function switchTab(tabId) {
    // Remove active class from all tab buttons
    const tabBtns = document.querySelectorAll('.tab__btn');
    tabBtns.forEach(btn => btn.classList.remove('active'));
    
    // Set active class on the button that matches the tab click
    const evt = window.event;
    if (evt && evt.currentTarget) {
        evt.currentTarget.classList.add('active');
    } else if (evt && evt.target) {
        evt.target.classList.add('active');
    }
    
    // Hide all portfolio contents
    const contents = document.querySelectorAll('.tab__content');
    contents.forEach(content => {
        content.classList.remove('active');
    });
    
    // Show active portfolio content
    const activeContent = document.getElementById(`${tabId}-portfolio`);
    if (activeContent) {
        activeContent.classList.add('active');
    }
}
