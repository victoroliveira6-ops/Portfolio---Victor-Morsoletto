document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".accordion-header");
    const accordion = document.querySelector(".accordion");

    header.addEventListener("click", () => {
        accordion.classList.toggle("ativo");
    });
});