document.addEventListener("DOMContentLoaded", function () {
    
    // --- 1. Init AOS (Animate on Scroll) ---
    AOS.init({
        duration: 800,
        once: true,
        mirror: false
    });

    // --- 2. Sticky Navbar Visual Optimization ---
    const navbar = document.getElementById("mainNavbar");
    window.addEventListener("scroll", function () {
        if (window.scrollY > 40) {
            navbar.style.backgroundColor = "#030712"; // Deepens backdrop on scrolling down
            navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";
        } else {
            navbar.style.backgroundColor = "var(--dark-bg)";
            navbar.style.boxShadow = "none";
        }
    });

    // --- 3. Typed.js Real-time Re-rendering Engine ---
    if (document.getElementById("typed-text")) {
        new Typed("#typed-text", {
            strings: ["Full Stack Developer", "Problem Solver", "Software Engineer"],
            typeSpeed: 60,
            backSpeed: 40,
            loop: true
        });
    }

    // --- 4. Intersection Observer Skill Bar Animation System ---
    const skillBars = document.querySelectorAll(".progress-bar");
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetBar = entry.target;
                const targetWidth = targetBar.getAttribute("data-width");
                targetBar.style.width = targetWidth;
                skillObserver.unobserve(targetBar);
            }
        });
    }, { threshold: 0.1 });

    skillBars.forEach(bar => skillObserver.observe(bar));

    // --- 5. Swiper Slider Configuration Setup ---
    new Swiper(".testimonialSwiper", {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        }
    });

    // --- 6. Back-To-Top Button Management Logic ---
    const backToTopBtn = document.getElementById("btnBackToTop");
    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            backToTopBtn.style.display = "flex";
        } else {
            backToTopBtn.style.display = "none";
        }
    });

    backToTopBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // --- 7. Contact Form Handling Simulation ---
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Message sent successfully!");
            contactForm.reset();
        });
    }
});