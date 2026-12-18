// AHT PORTFOLIO JAVASCRIPT

// ===============================
// MOBILE NAVIGATION MENU
// ===============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close menu after selecting a page
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            menuToggle.textContent = "☰";
        });
    });
}


// ===============================
// AUTOMATIC COPYRIGHT YEAR
// ===============================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ===============================
// CONTACT FORM - FORMSPREE
// ===============================

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const status = document.getElementById("form-status");
        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        if (!status || !submitButton) {
            console.error("Contact form status or submit button is missing.");
            return;
        }

        if (!contactForm.action || contactForm.action === window.location.href) {
            status.textContent = "The contact form has not been configured yet.";
            return;
        }

        status.textContent = "Sending your message...";
        submitButton.disabled = true;

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                status.textContent =
                    "Thank you! Your message has been sent successfully.";

                contactForm.reset();
            } else {
                status.textContent =
                    "Sorry, your message could not be sent. Please try again.";
            }
        } catch (error) {
            console.error("Contact form error:", error);

            status.textContent =
                "Connection error. Please check your internet and try again.";
        } finally {
            submitButton.disabled = false;
        }
    });
}
