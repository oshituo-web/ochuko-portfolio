// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Control the menu's open and closed states
function setMenuState(isOpen) {
    navLinks.classList.toggle("active", isOpen);

    menuToggle.textContent = isOpen ? "×" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
}

// Open and close the menu
menuToggle.addEventListener("click", function () {
    const isMenuOpen = navLinks.classList.contains("active");
    setMenuState(!isMenuOpen);
});

// Close the menu after selecting a link
navLinks.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
        setMenuState(false);
    }
});

// Close the menu when clicking outside
document.addEventListener("click", function (event) {
    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        setMenuState(false);
    }
});

// Close the menu with Escape
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        setMenuState(false);
    }
});


// Theme toggle
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");

function updateThemeButton(theme) {
    const isDark = theme === "dark";

    themeIcon.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
    );

    themeToggle.setAttribute("aria-pressed", isDark);
}
// local storage: theme preference
const savedTheme = localStorage.getItem("portfolio-theme");

const currentTheme = savedTheme === "dark" ? "dark" : "light";

document.documentElement.setAttribute("data-theme", currentTheme);

updateThemeButton(currentTheme);

// switching themes
themeToggle.addEventListener("click", function () {
    const currentTheme = document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);

    localStorage.setItem("portfolio-theme", newTheme);

    updateThemeButton(newTheme);
});

// Active navigation
// Active navigation
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            const currentSection = entry.target.id;

            navItems.forEach(function (item) {
                item.classList.remove("active");

                if (item.getAttribute("href") === `#${currentSection}`) {
                    item.classList.add("active");
                }
            });
        }
    });
}, {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0
});

sections.forEach(function (section) {
    observer.observe(section);
});

sections.forEach(function (section) {
    observer.observe(section);
});

// Scroll reveal animations
const revealElements = document.querySelectorAll("section[id]:not(#home)");

const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(function (element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// Back to top
const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Project image carousel
const carousel = document.querySelector(".project-carousel");

if (carousel) {
    const slides = carousel.querySelectorAll(".carousel-slide");
    const dots = carousel.querySelectorAll(".carousel-dot");

    let currentSlide = 0;
    let carouselInterval;

    // Display a particular screenshot
    function showSlide(index) {
        slides[currentSlide].classList.remove("active");
        dots[currentSlide].classList.remove("active");
        dots[currentSlide].setAttribute("aria-pressed", "false");

        currentSlide = index;

        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
        dots[currentSlide].setAttribute("aria-pressed", "true");
    }

    // Move to the next screenshot
    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }

    // Start automatic rotation
    function startCarousel() {
        carouselInterval = setInterval(nextSlide, 4500);
    }

    // Stop automatic rotation
    function stopCarousel() {
        clearInterval(carouselInterval);
    }

    // Allow visitors to select screenshots using the dots
    dots.forEach(function (dot) {
        dot.addEventListener("click", function () {
            const selectedIndex = Number(dot.dataset.slideTo);

            stopCarousel();
            showSlide(selectedIndex);
            startCarousel();
        });
    });

    // Pause when the visitor hovers over the carousel
    carousel.addEventListener("mouseenter", stopCarousel);

    // Resume when the visitor moves away
    carousel.addEventListener("mouseleave", startCarousel);

    startCarousel();
}