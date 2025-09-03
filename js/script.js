document.addEventListener("DOMContentLoaded", function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll("a.nav-link, .btn[href^='#']").forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                const offsetTop = target.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: "smooth"
                });
            }
        });
    });

    // Sticky navigation bar with scroll effects
    window.addEventListener("scroll", function() {
        const navbar = document.querySelector(".navbar");
        const scrolled = window.scrollY > 50;
        
        if (scrolled) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Enhanced form validation for contact form
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const messageInput = document.getElementById("message");

        // Real-time validation
        nameInput.addEventListener("blur", validateName);
        emailInput.addEventListener("blur", validateEmail);
        messageInput.addEventListener("blur", validateMessage);

        // Form submission
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();
            
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isMessageValid = validateMessage();

            if (isNameValid && isEmailValid && isMessageValid) {
                // Show success message with animation
                showSuccessMessage();
                contactForm.reset();
                // Remove validation classes
                [nameInput, emailInput, messageInput].forEach(input => {
                    input.classList.remove("is-valid", "is-invalid");
                });
            } else {
                showErrorMessage();
            }
        });

        function validateName() {
            const name = nameInput.value.trim();
            if (name === "" || name.length < 2) {
                setFieldState(nameInput, false, "Please enter a valid name (at least 2 characters)");
                return false;
            } else {
                setFieldState(nameInput, true, "Looks good!");
                return true;
            }
        }

        function validateEmail() {
            const email = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                setFieldState(emailInput, false, "Please enter a valid email address");
                return false;
            } else {
                setFieldState(emailInput, true, "Looks good!");
                return true;
            }
        }

        function validateMessage() {
            const message = messageInput.value.trim();
            if (message === "" || message.length < 10) {
                setFieldState(messageInput, false, "Please enter a message (at least 10 characters)");
                return false;
            } else {
                setFieldState(messageInput, true, "Looks good!");
                return true;
            }
        }

        function setFieldState(field, isValid, message) {
            const feedback = field.parentNode.querySelector(".invalid-feedback") || 
                           field.parentNode.querySelector(".valid-feedback");
            
            if (feedback) {
                feedback.remove();
            }

            const feedbackDiv = document.createElement("div");
            feedbackDiv.className = isValid ? "valid-feedback" : "invalid-feedback";
            feedbackDiv.textContent = message;
            field.parentNode.appendChild(feedbackDiv);

            field.classList.remove("is-valid", "is-invalid");
            field.classList.add(isValid ? "is-valid" : "is-invalid");
        }

        function showSuccessMessage() {
            const alert = createAlert("success", "Thank you! Your message has been sent successfully. We'll get back to you soon!");
            contactForm.parentNode.insertBefore(alert, contactForm);
            setTimeout(() => alert.remove(), 5000);
        }

        function showErrorMessage() {
            const alert = createAlert("danger", "Please correct the errors above and try again.");
            contactForm.parentNode.insertBefore(alert, contactForm);
            setTimeout(() => alert.remove(), 5000);
        }

        function createAlert(type, message) {
            const alert = document.createElement("div");
            alert.className = `alert alert-${type} alert-dismissible fade show`;
            alert.innerHTML = `
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            `;
            return alert;
        }
    }

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("appear");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe sections for animations
    document.querySelectorAll(".menu-section, .about-section, .contact-section").forEach(section => {
        section.classList.add("fade-in");
        observer.observe(section);
    });

    // Observe menu cards for staggered animation
    document.querySelectorAll(".menu-section .card").forEach((card, index) => {
        card.classList.add("fade-in");
        card.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(card);
    });

    // Parallax effect for hero section
    window.addEventListener("scroll", function() {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector(".hero-section");
        if (heroSection) {
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        }
    });

    // Add loading animation for images
    document.querySelectorAll("img").forEach(img => {
        img.addEventListener("load", function() {
            this.style.opacity = "1";
        });
        
        if (img.complete) {
            img.style.opacity = "1";
        } else {
            img.style.opacity = "0";
            img.style.transition = "opacity 0.3s ease";
        }
    });

    // Mobile menu close on link click
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", function() {
            const navbarCollapse = document.querySelector(".navbar-collapse");
            if (navbarCollapse.classList.contains("show")) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });

    // Add hover sound effect (optional)
    document.querySelectorAll(".btn, .card, .nav-link").forEach(element => {
        element.addEventListener("mouseenter", function() {
            // You can add sound effects here if needed
            this.style.transition = "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)";
        });
    });

    // Preload images for better performance
    const imageUrls = [
        "img/hero_background.jpg",
        "img/pasta.jpg",
        "img/burger.jpg",
        "img/salad.jpg",
        "img/restaurant_interior.jpg"
    ];

    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
});


