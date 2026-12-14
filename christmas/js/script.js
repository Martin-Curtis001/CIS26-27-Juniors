document.documentElement.classList.remove("js");

const menubutton = document.querySelector(".menu-toggle");
const navlinks = document.querySelector(".nav-links");

menubutton.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "Close" : "Menu";
});