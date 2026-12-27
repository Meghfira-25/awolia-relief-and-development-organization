//  THEME TOGGLE

const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const dark = document.body.classList.toggle("dark-mode");

        themeToggle.innerHTML = dark
            ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
            : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';

        themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    });
}

// navbar scroll

const navbar = document.querySelector(".navbar");
function updateNavbar() {
    navbar?.classList.toggle("scrolled", window.scrollY > 20);
}
window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

// impact counter
const counters = document.querySelectorAll(".counter");
function animateCounter(counter) {
    const target = Number(counter.dataset.target);
    const duration = 1800;
    const startTime = performance.now();
    if (!Number.isFinite(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        counter.textContent = target.toLocaleString();
        return;
    }

    function update(currentTime) {
        const progress = Math.max(0, Math.min((currentTime - startTime) / duration, 1));
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(target * easedProgress).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// counter observer
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
} else {
    counters.forEach(animateCounter);
}