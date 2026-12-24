// FEATURE 1: DARK / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    const darkModeEnabled = document.body.classList.toggle("dark-mode");

    themeToggle.textContent = darkModeEnabled
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

    themeToggle.setAttribute("aria-pressed", String(darkModeEnabled));

    // Remember the selected theme in this browser.
    localStorage.setItem("portfolioTheme", darkModeEnabled ? "dark" : "light");
});

// Restore previously selected theme.
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
    themeToggle.setAttribute("aria-pressed", "true");
}


// FEATURE 2: CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const emailError = document.getElementById("emailError");
const formSuccess = document.getElementById("formSuccess");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    emailError.textContent = "";
    formSuccess.textContent = "";

    if (name === "") {
        formSuccess.textContent = "Please enter your name.";
        nameInput.focus();
        return;
    }

    if (email === "") {
        emailError.textContent = "Email address is required.";
        emailInput.focus();
        return;
    }

    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        emailInput.focus();
        return;
    }

    if (message === "") {
        formSuccess.textContent = "Please enter a message.";
        messageInput.focus();
        return;
    }

    formSuccess.textContent =
        "Your details passed validation. This demo form does not send messages yet.";

    contactForm.reset();
});


// FEATURE 3: BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
