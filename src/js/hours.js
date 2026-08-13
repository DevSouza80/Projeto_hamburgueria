const elementPulse = document.getElementById("pulse-hours");
const textStatus = document.getElementById("pulse-text");
const iconStatus = document.getElementById("icon-status");

const agora = new Date();
const horaAtual = agora.getHours();
const minutoAtual = agora.getMinutes();


const minutosAgora = horaAtual * 60 + minutoAtual;
const abertura = 18 * 60;
const fechamento = 22 * 60;

const estaAberto = minutosAgora >= abertura && minutosAgora < fechamento;

if(estaAberto) {
    elementPulse.classList.remove('fechado');
    elementPulse.classList.add('aberto');
    textStatus.textContent = "Aberto Agora";

    iconStatus.classList.remove("bi-x-octagon-fill");
    iconStatus.classList.add("bi-flag-fill");
} else {
    elementPulse.classList.remove("aberto");
    elementPulse.classList.add("fechado");
    textStatus.textContent = "Fechado Agora";

    iconStatus.classList.remove("bi-flag-fill");
    iconStatus.classList.add("bi-x-octagon-fill");
}