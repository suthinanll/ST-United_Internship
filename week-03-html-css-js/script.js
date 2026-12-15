// Select DOM elements using querySelector and querySelectorAll
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#primary-nav");
const anchorLinks = document.querySelectorAll('a[href^="#"]');

// Toggle the mobile hamburger menu on click
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Smooth scroll to sections and close the mobile menu when a link is clicked
anchorLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const targetSection = targetId ? document.querySelector(targetId) : null;

    if (targetSection) {
      event.preventDefault();
      targetSection.scrollIntoView({ behavior: "smooth" });
    }

    if (mainNav && mainNav.classList.contains("is-open")) {
      mainNav.classList.remove("is-open");
      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
      }
    }
  });
});
