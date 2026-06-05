document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Navbar Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight / 5 * 4;
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // 3. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(i => {
                if(i !== item) {
                    i.querySelector('.faq-body').style.display = 'none';
                    i.querySelector('i').style.transform = 'rotate(0deg)';
                }
            });

            // Toggle current item
            const body = item.querySelector('.faq-body');
            const icon = item.querySelector('i');
            if (body.style.display === 'block') {
                body.style.display = 'none';
                icon.style.transform = 'rotate(0deg)';
            } else {
                body.style.display = 'block';
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });

    // 4. Smooth Scrolling for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Contact Form Simulation
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for reaching out! We will contact you shortly.');
            contactForm.reset();
        });
    }

    // 6. Mobile Menu Logic (Simplified)
    const menuBtn = document.querySelector('.mobile-menu-btn');
    menuBtn.addEventListener('click', () => {
        alert('Mobile menu functionality can be added here (e.g., sliding sidebar).');
    });
});