const $hour = document.querySelector(".hour");
const $minutes = document.querySelector(".minutes");
const $seconds = document.querySelector(".seconds");
const $date = document.querySelector(".date>h2");

const $btnTheme = document.querySelector(".theme");

function cambiarTema(e) {
    const body = document.body;
    body.classList.toggle("dark");
    if (body.classList.contains("dark")) {
        e.target.textContent = "Light Mode";
    } else {
        e.target.textContent = "Dark Mode";
    }
}


$btnTheme.addEventListener("click", cambiarTema);

const dias = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miercoles",
    "Jueves",
    "Viernes",
    "Sábado",
];

const meses = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
];

function setDate() {
    const fecha = new Date();

    const dia = fecha.getDay();
    const diaNumero = fecha.getDate();
    const mes = fecha.getMonth();
    const año = fecha.getFullYear();

    const aMostrar = `${dia[dias]}, ${diaNumero} de ${mes[meses]} de ${año}`;
  // template string
    $date.textContent = aMostrar;

    const hora = fecha.getHours();
    const minutos = fecha.getMinutes();
    const segundos = fecha.getSeconds();

    const formatDigit = (n) => (n < 10 ? "0" + n : n);

    $hour.textContent = formatDigit(hora);
    $minutes.textContent = formatDigit(minutos);
    $seconds.textContent = formatDigit(segundos);
}

setInterval(setDate, 0);
