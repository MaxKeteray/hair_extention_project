const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const menuOverlay = document.querySelector(".menu-overlay");

menuToggle.addEventListener("click", function() {
    mobileMenu.classList.add("active");
    menuOverlay.classList.add("active");
});
menuOverlay.addEventListener("click", function() {
    mobileMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
});