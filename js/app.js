
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // Update copyright year
    const year = new Date().getFullYear();

    document.querySelectorAll("[data-year]").forEach((element) => {
        element.textContent = year;
    });

    // Highlight the current navigation page
    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    document.querySelectorAll(".main-nav a").forEach((link) => {
        const page = link.getAttribute("href");

        if (page && page.toLowerCase() === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });

})
