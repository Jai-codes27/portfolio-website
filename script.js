// ===================================
// 1. TYPING ANIMATION
// ===================================

const words = [
    "Developer in Progress.",
    "Learning Python.",
    "Exploring Artificial Intelligence.",
    "Building New Ideas."
];

const typingElement = document.getElementById("typing");

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 45 : 85;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1500;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ===================================
// 2. MOBILE NAVIGATION
// ===================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    menuBtn.textContent =
        navLinks.classList.contains("open") ? "✕" : "☰";

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuBtn.textContent = "☰";

    });

});


// ===================================
// 3. SCROLL REVEAL
// ===================================

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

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

document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
});


// ===================================
// 4. SCROLL PROGRESS
// ===================================

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const pageHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;

    progressBar.style.width = progress + "%";

});


// ===================================
// 5. DARK / LIGHT THEME
// ===================================

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("jai-theme");

if (savedTheme === "light") {

    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";

}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight =
        document.body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "☾" : "☼";

    localStorage.setItem(
        "jai-theme",
        isLight ? "light" : "dark"
    );

});


// ===================================
// 6. CONSOLE MESSAGE
// ===================================

console.log(
    "%c Jai's Developer Portfolio ",
    "background:#8054db;color:white;padding:10px;border-radius:5px;"
);

console.log("Built with HTML, CSS and JavaScript.");