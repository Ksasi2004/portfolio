// =========================================
// SASI.A — PORTFOLIO JAVASCRIPT
// =========================================


// ELEMENTS

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const header = document.getElementById("header");
const loader = document.getElementById("loader");
const typedText = document.getElementById("typedText");
const year = document.getElementById("year");


// =========================================
// 1. PAGE LOADER
// =========================================

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.classList.add("hidden");

    }, 500);

});


// Fallback if the page takes too long to load

setTimeout(() => {

    loader.classList.add("hidden");

}, 3000);


// =========================================
// 2. MOBILE NAVIGATION
// =========================================

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Close menu when clicking outside

document.addEventListener("click", (event) => {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedMenuButton = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {

        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


// =========================================
// 3. HEADER SCROLL EFFECT
// =========================================

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


// =========================================
// 4. TYPING ANIMATION
// =========================================

const typingWords = [

    "web experiences",
    "useful applications",
    "better solutions",
    "digital products"

];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

const typingSpeed = 90;
const deletingSpeed = 45;
const wordPause = 1300;


function typeAnimation() {

    if (!typedText) {
        return;
    }

    const currentWord = typingWords[wordIndex];

    if (!deleting) {

        typedText.textContent = currentWord.substring(
            0,
            characterIndex + 1
        );

        characterIndex++;

        if (characterIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeAnimation, wordPause);

            return;

        }

        setTimeout(typeAnimation, typingSpeed);

    } else {

        typedText.textContent = currentWord.substring(
            0,
            characterIndex - 1
        );

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= typingWords.length) {

                wordIndex = 0;

            }

            setTimeout(typeAnimation, 350);

            return;

        }

        setTimeout(typeAnimation, deletingSpeed);

    }

}


// Start typing animation

if (typedText) {

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {

        typedText.textContent = "";

        typeAnimation();

    }

}


// =========================================
// 5. SCROLL REVEAL ANIMATION
// =========================================

const revealElements = document.querySelectorAll(".reveal");


const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach((element) => {

    revealObserver.observe(element);

});


// =========================================
// 6. ACTIVE NAVIGATION ON SCROLL
// =========================================

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");


const sectionObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const currentSection = entry.target.id;

                navigationLinks.forEach((link) => {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + currentSection
                    ) {

                        link.classList.add("active");

                    }

                });

            }

        });

    },

    {
        rootMargin: "-35% 0px -55% 0px"
    }

);


sections.forEach((section) => {

    sectionObserver.observe(section);

});


// =========================================
// 7. AUTOMATIC COPYRIGHT YEAR
// =========================================

if (year) {

    year.textContent = new Date().getFullYear();

}


// =========================================
// 8. IMAGE FALLBACK
// =========================================

const heroImage = document.querySelector(".hero-image");

if (heroImage) {

    heroImage.addEventListener("error", () => {

        heroImage.style.display = "none";

        const imageFrame = document.querySelector(".hero-image-frame");

        imageFrame.style.background =
            "linear-gradient(145deg, #25203d, #111527)";

    });

}
