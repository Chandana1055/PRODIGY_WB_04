// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. SMOOTH SCROLLING FOR NAV LINKS --- */
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop - 70, // Offsetting for the fixed navbar
                behavior: 'smooth'
            });
        });
    });

    /* --- 2. REVEAL ANIMATION ON SCROLL --- */
    // This makes sections fade in as you scroll down
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Apply initial hidden state and observe cards
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "all 0.8s ease-out";
        observer.observe(card);
    });

    /* --- 3. ACTIVE NAV LINK SPY --- */
    // Highlights the navigation link based on which section is on screen
    window.addEventListener('scroll', () => {
        let current = "";
        const sections = document.querySelectorAll('section, header');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.style.color = "var(--accent)";
                link.style.borderBottom = "2px solid var(--accent)";
            } else {
                link.style.color = "var(--text-white)";
                link.style.borderBottom = "none";
            }
        });
    });

    /* --- 4. DYNAMIC TYPING EFFECT (Optional) --- */
    const heroText = document.querySelector('.hero h1');
    const originalText = heroText.innerText;
    heroText.innerText = "";
    let i = 0;

    function typeWriter() {
        if (i < originalText.length) {
            heroText.innerHTML += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    typeWriter();

});
