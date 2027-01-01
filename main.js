// Theme toggle
const themeButton = document.getElementById("themeToggle");

if (themeButton) {
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        const icon = themeButton.querySelector("i");

        icon.classList.toggle("fa-sun", isDark);
        icon.classList.toggle("fa-moon", !isDark);
        themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    });
}

// Navbar background on scroll
const navbar = document.querySelector(".navbar");

function updateNavbar() {
    if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 20);
    }
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

// Impact counters
const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {
    const target = Number(counter.dataset.target);
    const duration = 1800;
    const startTime = performance.now();

    if (!Number.isFinite(target)) {
        return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        counter.textContent = target.toLocaleString();
        return;
    }

    function updateCount(currentTime) {
        let progress = (currentTime - startTime) / duration;
        progress = Math.max(0, Math.min(progress, 1));

        // Starts fast and slows down near the end
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(target * eased).toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(updateCount);
        }
    }

    requestAnimationFrame(updateCount);
}

// Start each counter when it scrolls into view
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(function (counter) {
        observer.observe(counter);
    });
} else {
    counters.forEach(animateCounter);
}



const amountButtons = document.querySelectorAll(".donate-amounts button");
const causeButtons = document.querySelectorAll(".donate-cause-btn");

const amountInput = document.getElementById("donationAmount");
const causeInput = document.getElementById("donationCause");
const messageInput = document.getElementById("donationMessage");

const donateForm = document.getElementById("donateForm");
const donationSummary = document.getElementById("donationSummary");


// Scroll Behavior

const scrollBehavior = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches ? "auto" : "smooth";


// Select Donation Amount

amountButtons.forEach(button => {

    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {

        amountButtons.forEach(item => {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        amountInput.value = button.dataset.amount;

        donationSummary.hidden = true;

    });

});


// Custom Donation Amount

amountInput.addEventListener("input", () => {

    amountButtons.forEach(button => {

        const selected =
            Number(button.dataset.amount) === Number(amountInput.value);

        button.classList.toggle("active", selected);

        button.setAttribute("aria-pressed", String(selected));

    });

    donationSummary.hidden = true;

});


// Select Donation Cause

causeButtons.forEach(button => {

    button.addEventListener("click", () => {

        causeInput.value = button.dataset.cause;

        donationSummary.hidden = true;

        document.getElementById("donation")
            .scrollIntoView({
                behavior: scrollBehavior
            });

        causeInput.focus({
            preventScroll: true
        });

    });

});


// Clear Outdated Summary

causeInput.addEventListener("change", () => {

    donationSummary.hidden = true;

});

messageInput.addEventListener("input", () => {

    donationSummary.hidden = true;

});


// Donation Form

donateForm.addEventListener("submit", event => {

    event.preventDefault();

    const amount = Number(amountInput.value);

    const cause = causeInput.value;

    const message = messageInput.value.trim();

    if (!Number.isFinite(amount) || amount < 1) {

        amountInput.focus();

        return;

    }

    const formattedAmount = amount.toLocaleString("en-ET", {

        minimumFractionDigits: 2,

        maximumFractionDigits: 2

    });

    let summary =
        `Your Intended Donation\n\n` +
        `Amount: ETB ${formattedAmount}\n` +
        `Purpose: ${cause}\n`;

    if (message) {

        summary += `Message: ${message}\n`;

    }

    summary +=
        `\nPlease contact Awolia to confirm the official ` +
        `bank account and donation arrangements. ` +
        `No payment has been processed.`;

    donationSummary.textContent = summary;

    donationSummary.hidden = false;

    document.getElementById("bank-transfer")
        .scrollIntoView({
            behavior: scrollBehavior
        });

});


// Copy Bank Account Number
// Activates when verified bank account buttons are added.

const copyButtons = document.querySelectorAll(".donate-copy");

copyButtons.forEach(button => {

    button.addEventListener("click", async () => {

        const accountNumber = button.dataset.account;

        if (!accountNumber || !/^\d+$/.test(accountNumber)) {
            return;
        }

        try {
            await navigator.clipboard.writeText(accountNumber);
            button.textContent = "Copied!";
            setTimeout(() => {

                button.textContent = "Copy";

            }, 2000);

        } catch (error) {

            button.textContent = "Copy manually";

        }

    });

});


const newsArticles = [
    {
        id: 1,
        category: "Education",
        title: "Building a Better Future Through Education",
        date: "Publication date pending",
        image: "../images/education.jpg",
        caption: "Education and learning at Awolia.",
        summary: "Exploring the importance of accessible education and supportive learning environments in community development.",

        content: `
            <p>
                Education plays a fundamental role in creating
                sustainable opportunities for individuals, families
                and communities. Access to quality learning can
                help young people develop the knowledge and skills
                necessary for their future.
            </p>

            <h2>Creating Supportive Learning Environments</h2>

            <p>
                A comprehensive educational environment extends
                beyond classroom instruction. Libraries, laboratories,
                learning resources and student support services
                contribute to meaningful academic development.
            </p>

            <p>
                Educational institutions also play an important role
                in encouraging responsibility, collaboration,
                creativity and independent thinking among students.
            </p>

            <blockquote>
                Education is an investment in the future of
                individuals and their communities.
            </blockquote>

            <h2>Looking Towards the Future</h2>

            <p>
                Continued investment in educational opportunities
                can strengthen communities and help future generations
                contribute positively to society.
            </p>
        `
    },

    {
        id: 2,
        category: "Healthcare",
        title: "Strengthening Access to Community Healthcare",
        date: "Publication date pending",
        image: "../images/healthcare.jpg",
        caption: "Healthcare and community well-being.",
        summary: "Understanding the importance of accessible healthcare services and community health awareness.",

        content: `
            <p>
                Access to healthcare is an essential component
                of community development. Quality health services
                contribute to individual well-being and stronger
                communities.
            </p>

            <h2>Supporting Community Well-being</h2>

            <p>
                Health education, preventive care and accessible
                medical services can help communities make informed
                decisions about their health.
            </p>

            <h2>Promoting Health Awareness</h2>

            <p>
                Community awareness encourages individuals to seek
                appropriate medical care and develop healthy habits
                that support long-term well-being.
            </p>
        `
    },

    {
        id: 3,
        category: "Humanitarian Support",
        title: "Supporting Vulnerable Families and Communities",
        date: "Publication date pending",
        image: "../images/donation.jpg",
        caption: "Humanitarian assistance and community support.",
        summary: "The role of humanitarian assistance in supporting vulnerable individuals and families.",

        content: `
            <p>
                Humanitarian assistance plays an important role
                in supporting individuals and families experiencing
                difficult circumstances.
            </p>

            <h2>Responding to Community Needs</h2>

            <p>
                Access to essential resources, social support and
                sustainable opportunities can help vulnerable
                communities overcome everyday challenges.
            </p>

            <h2>Working Together for Lasting Change</h2>

            <p>
                Collaboration between organizations, volunteers
                and community members can contribute to meaningful
                and sustainable development.
            </p>
        `
    },

    {
        id: 4,
        category: "Community Development",
        title: "Creating Sustainable Opportunities for Communities",
        date: "Publication date pending",
        image: "../images/community.jpg",
        caption: "Community development and empowerment.",
        summary: "Exploring how community participation and sustainable development contribute to lasting change.",

        content: `
            <p>
                Sustainable community development focuses on
                strengthening the capacity of individuals and
                communities to improve their circumstances.
            </p>

            <h2>Empowerment Through Participation</h2>

            <p>
                Community participation helps ensure that
                development initiatives reflect local needs,
                priorities and opportunities.
            </p>

            <h2>Building Long-term Opportunities</h2>

            <p>
                Education, skills development and collaboration
                can contribute to stronger and more resilient
                communities.
            </p>
        `
    }
];


// Get selected article ID

const params = new URLSearchParams(window.location.search);
const newsId = Number(params.get("id") || 1);

const article = newsArticles.find(news => news.id === newsId);


// Render Article

if (!article) {

    document.getElementById("nd-article").hidden = true;
    document.getElementById("relatedSection").hidden = true;
    document.getElementById("newsNotFound").hidden = false;

    document.title = "Article Not Found | Awolia";

} else {

    document.title = `${article.title} | Awolia`;

    document.getElementById("newsCategory").textContent =
        article.category;

    document.getElementById("newsTitle").textContent =
        article.title;

    document.getElementById("newsSummary").textContent =
        article.summary;

    document.getElementById("newsDate").textContent =
        article.date;

    document.getElementById("newsImage").src =
        article.image;

    document.getElementById("newsImage").alt =
        article.caption;

    document.getElementById("imageCaption").textContent =
        article.caption;

    document.getElementById("newsContent").innerHTML =
        article.content;


    // Reading Time

    const text = document.getElementById("newsContent").innerText;
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 200));

    document.getElementById("readingTime").textContent =
        `${minutes} min read`;


    // Other Articles

    const otherNews = newsArticles.filter(
        news => news.id !== article.id
    );


    // Recent News

    const recentNews = document.getElementById("recentNews");

    otherNews.slice(0, 3).forEach(news => {

        recentNews.innerHTML += `
            <a href="news-detail.html?id=${news.id}"
               class="nd-recent-item">

                <div class="nd-recent-image">
                    <img src="${news.image}"
                         alt="${news.caption}"
                         loading="lazy">
                </div>

                <div>
                    <h4>${news.title}</h4>
                    <span>${news.date}</span>
                </div>

            </a>
        `;

    });


    // Related News

    const relatedNews = document.getElementById("relatedNews");

    const relatedArticles = [...otherNews].sort((a, b) =>
        Number(b.category === article.category) -
        Number(a.category === article.category)
    );

    relatedArticles.slice(0, 3).forEach(news => {

        relatedNews.innerHTML += `
            <div class="col-md-6 col-lg-4">

                <a href="news-detail.html?id=${news.id}"
                   class="nd-card">

                    <div class="nd-card-image">
                        <img src="${news.image}"
                             alt="${news.caption}"
                             loading="lazy">
                    </div>

                    <div class="nd-card-body">

                        <span class="nd-card-category">
                            ${news.category}
                        </span>

                        <h3>${news.title}</h3>

                        <p>${news.summary}</p>

                        <div class="nd-card-bottom">
                            <span>${news.date}</span>
                            <i class="bi bi-arrow-up-right"></i>
                        </div>

                    </div>

                </a>

            </div>
        `;

    });


    // Social Sharing

    const pageUrl = encodeURIComponent(window.location.href);
    const pageTitle = encodeURIComponent(article.title);

    document.getElementById("shareFacebook").href =
        `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;

    document.getElementById("shareTelegram").href =
        `https://t.me/share/url?url=${pageUrl}&text=${pageTitle}`;

    document.getElementById("shareWhatsapp").href =
        `https://wa.me/?text=${pageTitle}%20${pageUrl}`;


    // Copy Article Link

    const copyLink = document.getElementById("copyLink");
    const copyStatus = document.getElementById("copyStatus");

    copyLink.addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(window.location.href);

            copyLink.innerHTML = '<i class="bi bi-check-lg"></i>';
            copyStatus.textContent = "Link copied!";

            setTimeout(() => {
                copyLink.innerHTML =
                    '<i class="bi bi-link-45deg"></i>';

                copyStatus.textContent = "";
            }, 2500);

        } catch {

            copyStatus.textContent =
                "Please copy the link from your address bar.";

        }

    });

}


