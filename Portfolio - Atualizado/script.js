<<<<<<< HEAD
const videoIntro = document.getElementById("videoIntro");
const introDiv = document.getElementById("intro");
const siteDiv = document.getElementById("site");

// Função para fazer a transição para o site
function transicaoSite() {
    introDiv.classList.add("sumir");
    siteDiv.style.display = "block";

    // Remove o elemento da intro do DOM após a animação para poupar memória
    setTimeout(() => {
        introDiv.style.display = "none";
    }, 800);
}

// Quando o vídeo acabar
videoIntro.addEventListener("ended", transicaoSite);

// Permitir pular ao clicar na intro
introDiv.addEventListener("click", transicaoSite);

// Função dos Cards
function toggle(elemento) {
    // Fecha outros cards abertos (opcional, para ficar mais limpo)
    const cards = document.querySelectorAll('.card');
    cards.forEach(c => {
        if (c !== elemento) c.classList.remove('ativo');
    });

    // Abre/Fecha o card clicado
    elemento.classList.toggle("ativo");
}

=======
const videoIntro = document.getElementById("videoIntro");
const introDiv = document.getElementById("intro");
const siteDiv = document.getElementById("site");

// Função para fazer a transição para o site
function transicaoSite() {
    introDiv.classList.add("sumir");
    siteDiv.style.display = "block";

    // Remove o elemento da intro do DOM após a animação para poupar memória
    setTimeout(() => {
        introDiv.style.display = "none";
    }, 800);
}

// Quando o vídeo acabar
videoIntro.addEventListener("ended", transicaoSite);

// Permitir pular ao clicar na intro
introDiv.addEventListener("click", transicaoSite);

// Função dos Cards
function toggle(elemento) {
    // Fecha outros cards abertos (opcional, para ficar mais limpo)
    const cards = document.querySelectorAll('.card');
    cards.forEach(c => {
        if (c !== elemento) c.classList.remove('ativo');
    });

    // Abre/Fecha o card clicado
    elemento.classList.toggle("ativo");
}
>>>>>>> fa1f25a32ac913ecb0d46c3ea13734c43bd9143d
