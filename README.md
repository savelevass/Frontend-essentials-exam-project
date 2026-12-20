# Frontend-essentials-exam-project

FRAM — Sustainable Food Delivery Webshop

FRAM is a responsive frontend webshop connecting customers in Norway with fresh, seasonal produce from local partnering farms. Built with semantic HTML5, CSS3 Flexbox, and JavaScript, the application implements the FRAM Figma design with a focus on accessibility, performance, and external API integration.

Features
•	Home Page (index.html): Full-viewport hero section, seasonal selection and chat promotional blocks, a 4-step circular container service breakdown, a popular produce showcase (with horizontal scrolling on mobile), and a validated newsletter signup form.
•	Products Page (products.html): Dynamic, flexible 3-column product grid showcasing seasonal produce, persistent shopping basket counter (localStorage), and an interactive map displaying partnering farm Braastad Gaard (Roa, Norway).
•	Chat Page (chat.html): Interactive customer assistant interface with loading states, error handling, and live weather updates for Braastad Gaard powered by an external weather API.
•	Accessibility (WCAG 2.1 Level AA): Semantic landmarks (<header>, <nav>, <main>, <section>, <article>, <footer>), skip-to-content links, ARIA attributes (aria-expanded, aria-live, aria-label), screen-reader text fallbacks, and full keyboard navigation (Escape to close the menu, visible :focus-visible outlines).
Technologies Used
•	HTML5 & CSS3: Semantic markup, custom @font-face typography (Arimo and Frank Ruhl Libre), Flexbox layouts, and responsive media queries (1024px and 600px breakpoints).
•	JavaScript (ES6+): async/await and fetch() for API calls, DOM manipulation, client-side form validation, and localStorage state management.
•	External APIs & Libraries:
o	Open-Meteo Weather Forecast API — Fetches real-time temperature and wind speed at Braastad Gaard (60.2896° N, 10.6258° E) inside the chat interface.
o	Leaflet.js (v1.9.4) & OpenStreetMap — Renders the interactive map and location marker on the Products page.
Setup and Installation Instructions

This project runs entirely in the browser and requires no build tools, Node.js, or API keys.
1.	Clone the repository:
bash
git clone https://github.com
Use code with caution.
2.	Navigate to the project folder:
bash
cd fram-webshop
Use code with caution.
3.	Run locally:
o	Recommended: Open the folder in Visual Studio Code and launch index.html using the Live Server extension (http://127.0.0). Running via a local server ensures external map tiles load with proper HTTP headers.
o	Alternatively, open index.html directly in any modern web browser.
Usage Guide

•	Navigation: Click the menu icon (☰) in the top-left corner (or press Enter while focused) to open the slide-out navigation drawer. Press Escape or click × to close it.
•	Adding Products: Click Add to basket ↑ on any produce card on the Home or Products page to increment the basket counter in the top-right header.
•	Partnering Farm Map: Scroll to the bottom of products.html to pan, zoom, and click the marker for Braastad Gaard.
•	Customer Chat: Open chat.html and ask about the weather at the farm (e.g., "What is the weather at the farm?"), produce prices, or reusable delivery containers. Typing "error" simulates a connection failure to demonstrate the error banner.
API Limitations, Ethical Considerations & Biases

•	Public Weather API (Open-Meteo):
o	Limitations: Open-Meteo is free for non-commercial use without an API key, making it ideal for browser-based development without exposing secret credentials. However, it relies on public rate limits and internet availability; if the service is unreachable, the chat catches the error and displays a clear fallback message (Failed to connect. Wait and try again later.).
o	Data & Bias Considerations: Forecast models rely on regional meteorological station coverage and grid resolution, which can vary in accuracy across rural or mountainous Norwegian terrain. Weather data is presented as a general estimate rather than a guarantee for agricultural harvests.

•	Map Tiles (OpenStreetMap & Leaflet):
o	Limitations: Volunteer-run tile servers require valid HTTP referrers and have usage policies against heavy automated traffic. A visually hidden text list of partnering farms is included in the HTML so screen-reader users and users on slow connections can still access farm addresses.
o	Privacy: No user geolocation data is tracked or stored; the map centers solely on public farm coordinates.
Known Limitations & Future Improvements

•	Checkout Flow: The header basket counter tracks item quantities across pages via localStorage, while a dedicated checkout.html summary page is planned for a future iteration.

•	Dynamic Product Catalog: Product cards are currently structured in static HTML; moving product data to a JSON file or backend API would make inventory updates easier.

•	Expanded Chat Capabilities: Connecting the chat interface to a secure backend proxy with an AI language model would allow more open-ended customer support without exposing API keys in client-side code.
