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

