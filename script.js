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

/*chat form*/

const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatMessages = document.querySelector("#chat-messages");
const chatSubmitBtn = document.querySelector("#chat-submit-btn");

function addMessage(text, type) {
    const messageRow = document.createElement("div");

    if (type === "user") {
        messageRow.className = "chat-message user-message";
        const p = document.createElement("p");
        p.className = "chat-user-message";
        p.textContent = text;
        messageRow.appendChild(p);
    } else if (type === "bot") {
        messageRow.className = "chat-message bot-message";
        const label = document.createElement("span");
        label.className = "chat-sender";
        label.textContent = "FRAM";

        const p = document.createElement("p");
        p.className = "chat-bot-message";
        p.textContent = text;

        messageRow.appendChild(label);
        messageRow.appendChild(p);
    } else if (type === "error") {
        const errorText = document.createElement("p");
        errorText.className = "chat-error";
        errorText.textContent = text;
        messageRow.appendChild(errorText);
    }

    chatMessages.appendChild(messageRow);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return messageRow;
}

/*live weather at the farm*/
async function getFarmWeather() {
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=60.2896&longitude=10.6258&current_weather=true");

    if (!response.ok) {
        throw new Error("Weather API error: " + response.status);
    }

    const data = await response.json();
    const temperature = data.current_weather.temperature;
    const windSpeed = data.current_weather.windspeed;

    return "Right now at Braastad Gaard (Roa, Norway), it is " + temperature + "°C with wind speeds of " + windSpeed + " km/h.";
}

/*handles user questions*/
async function chatWithFRAM(userMessage) {
    const question = userMessage.toLowerCase();

    if (question.includes("error")) {
        throw new Error("Simulated connection error");
    }

    /*Calls the live opem-meteo API whe user asks about weather*/
    if (question.includes("weather") || question.includes("temperature") || question.includes("farm") || question.includes("braastad")) {
        return await getFarmWeather();
    }

    /*Simple replies for other common FRAM questioons*/
    if (question.includes("deliver") || question.includes("container") || question.includes("work")) {
        return "We deliver groceries in reusable containers. Leave your empty containers outside on your next delivery so we can clean and reuse them!";
    }

    if (question.includes("price") || question.includes("product") || question.includes("oats") || question.includes("onion") || question.includes("garlic")) {
        return "Our seasonal selection includes Oats (48 kr/kg), Red onions (36 kr/kg), Garlic (48 kr/kg), Carrots (36 kr/kg), and Potatoes (48 kr/kg).";
    }

    return "Ask me about the weather at our partnering farm (Braastad Gaard), our seasonal produce prices, or how our reusable containers work!";
}

if (chatForm && chatInput && chatMessages) {
    chatForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const userText = chatInput.value.trim();
        if (!userText) return;

        /*Show user message and clear input*/
        addMessage(userText, "user");
        chatInput.value = "";
        chatSubmitBtn.disabled = true;

        /*Show loading dots while waiting for response*/
        const loadingBubble = addMessage("...", "bot");

        try {
            const reply = await chatWithFRAM(userText);
            loadingBubble.remove();
            addMessage(reply, "bot");
        } catch (error) {
            console.error("Error calling API:", error);
            loadingBubble.remove();
            addMessage("Failed to connect. Wait and try again later.", "error");
        } finally {
            chatSubmitBtn.disabled = false;
            chatInput.focus();
        }
    });
}
