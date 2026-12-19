/*slide-out meny*/

const menuBtn = document.querySelector(".menu-btn");
const closeMenuBtn = document.querySelector(".close-meny-btn");
const mainNav = document.querySelector("#main-nav");

function openMenu() {
    mainNav.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    closeMenuBtn.focus();
}

function closeMenu() {
    mainNav.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.focus();
}

if (menuBtn && closeMenuBtn && mainNav) {
    menuBtn.addEventListener("click", openMenu);
    closeMenuBtn.addEventListener("click", closeMenu);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !mainNav.hidden) {
            closeMenu();
        }
    });
}

/*newsletter*/

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const firstNameInput = newsletterForm.querySelector("#first-name");
        const emailInput = newsletterForm.querySelector("#email");
        let statusMessage = newsletterForm.querySelector(".form-status");

        if (!statusMessage) {
            statusMessage = document.createElement("p");
            statusMessage.className = "form-status";
            statusMessage.setAttribute("role", "status");
            statusMessage.setAttribute("aria-live", "polite");
            newsletterForm.appendChild(statusMessage);
        }

        statusMessage.textContent = "Thank you, " + firstNameInput.value.trim() + "! You are subscribed.";
        firstNameInput.value = "";
        emailInput.value = "";
    });
}
