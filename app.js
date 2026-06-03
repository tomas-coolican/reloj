const $hour = document.querySelector(".hour");
const $minutes = document.querySelector(".minutes");
const $seconds = document.querySelector(".seconds");
const $date = document.querySelector(".date>h2");

const $btnTheme = document.querySelector(".theme");

const themeLS = localStorage.getItem("watch-theme");
const data = JSON.parse(themeLS);

if (data?.theme == "dark") {
    document.body.classList.add("dark");
    $btnTheme.textContent = "Light Mode";
}

function cambiarTema() {
    const body = document.body;
    body.classList.toggle("dark");
    const date = new Date().toLocaleDateString();
    const data = { theme: "light", date};

    if (body.classList.contains("dark")) {
        $btnTheme.textContent = "Light Mode";
        data.theme = "dark";
    } else {
        $btnTheme.textContent = "Dark Mode";
        
        const data = { theme: "light", date};
    }

    const datajson = JSON.stringify(data);
    localStorage.setItem("watch-theme", datajson);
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

    const aMostrar = `${dias[dia]}, ${diaNumero} de ${meses[mes]} de ${año}`;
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



// Parentescos - Nociones e introducción

const $section = document.querySelector(".date");
console.log($section.firstElementChild);