const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    const dark = document.body.classList.toggle("dark-mode");

    themeToggle.innerHTML = dark
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
});