<<<<<<< HEAD
// ==========================
// HEADER SCROLL
// ==========================
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 50);
    }
});

// ==========================
// SCROLL REVEAL (SEM BUG)
// ==========================
const elementos = document.querySelectorAll(".trabalho");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

elementos.forEach((el, i) => {
    el.classList.add("hidden");
    el.style.transitionDelay = `${i * 0.1}s`;
    observer.observe(el);
});

// ==========================
// EFEITO 3D SUAVE (SEM QUEBRAR)
// ==========================
elementos.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const rotateX = (y - 0.5) * -6;
        const rotateY = (x - 0.5) * 6;

        card.style.transform = `
            perspective(800px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.02)
        `;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});

// ==========================
// CURSOR PERSONALIZADO
// ==========================
const cursor = document.createElement("div");
cursor.classList.add("cursor");
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
    cursor.style.top = e.clientY + "px";
    cursor.style.left = e.clientX + "px";
});

document.querySelectorAll("a, button, .trabalho").forEach(el => {
    el.addEventListener("mouseenter", () => {
        cursor.style.transform = "scale(2)";
        cursor.style.opacity = "0.5";
    });

    el.addEventListener("mouseleave", () => {
        cursor.style.transform = "scale(1)";
        cursor.style.opacity = "1";
    });
});

// ==========================
// ACCORDION (SE EXISTIR)
// ==========================
const headerAccordion = document.querySelector(".accordion-header");
const accordion = document.querySelector(".accordion");

if (headerAccordion && accordion) {
    headerAccordion.addEventListener("click", () => {
        accordion.classList.toggle("ativo");
    });
}
=======
document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".accordion-header");
    const accordion = document.querySelector(".accordion");

    header.addEventListener("click", () => {
        accordion.classList.toggle("ativo");
    });
});
>>>>>>> fa1f25a32ac913ecb0d46c3ea13734c43bd9143d
