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

/* partnering farms map */

const mapElement = document.querySelector("#farm-map");

if (mapElement) {

    /*Coordinates for Braastad Gaard, Oppdalslinna 242, 2740 Roa, Norway*/
    const lat = 60.2896;
    const lon = 10.6258;

    const map = L.map("farm-map").setView([lat, lon], 13);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);

    L.marker([lat, lon])
        .addTo(map)
        .bindPopup("<strong>Braastad Gaard</strong><br>Oppdalslinna 242, 2740 Roa, Norway")
        .openPopup();
}

/*shopping basket*/

const cartBadge = document.querySelector(".cart");
const addButtons = document.querySelectorAll(".add-to-basket");

let basketCount = Number(localStorage.getItem("framBasketCount")) || 0;

function updateCartDisplay() {
    if (!cartBadge) return;
    cartBadge.textContent = basketCount;
    cartBadge.setAttribute("aria-label", "Shopping basket, " + basketCount + " items");
}

updateCartDisplay();

addButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        basketCount = basketCount + 1;
        localStorage.setItem("framBasketCount", basketCount);
        updateCartDisplay();

        const originalText = button.textContent;
        button.textContent = "Added ✓";
        setTimeout(function () {
            button.textContent = originalText;
        }, 1000);
    });
});
