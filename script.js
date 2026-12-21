// GOD'S LOVE BUSINESS WEBSITE

console.log("GOD'S LOVE website loaded successfully!");

// CUSTOMER ENQUIRY FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const service = document.getElementById("customerService").value;
    const message = document.getElementById("customerMessage").value.trim();

    if (!name || !phone || !service || !message) {
        alert("Please complete all the fields.");
        return;
    }

    const whatsappMessage =
        "NEW CUSTOMER ENQUIRY\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Service: " + service + "\n" +
        "Message: " + message;

    const whatsappURL =
        "https://wa.me/23275146917?text=" +
        encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});

// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after selecting a section

document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", closeMenu);
});

// Close menu with Escape or outside the navigation

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeMenu();
        menuToggle.focus();
    }
});

document.addEventListener("click", function(event) {
    if (!event.target.closest(".navbar") && navLinks.classList.contains("active")) {
        closeMenu();
    }
});

// Header shadow and active section highlighting

const header = document.querySelector("header");
const sectionLinks = document.querySelectorAll(".nav-links a[href^='#']");
const sections = document.querySelectorAll("main section[id]");

function updateOnScroll() {
    header.classList.toggle("scrolled", window.scrollY > 10);

    let currentSection = "home";

    sections.forEach(function(section) {
        if (window.scrollY >= section.offsetTop - 180) {
            currentSection = section.id;
        }
    });

    sectionLinks.forEach(function(link) {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });
}

window.addEventListener("scroll", updateOnScroll, { passive: true });
updateOnScroll();
