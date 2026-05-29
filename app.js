const $hour = document.querySelector(".hour");
const $minutes = document.querySelector(".minutes");
const $seconds = document.querySelector(".seconds");

const fecha = new Date();

const hora = fecha.getHours();
const minutos = fecha.getMinutes();
const segundos = fecha.getSeconds();

const formatDigit = (n) => (n < 10 ? "0" + n : n);

$hour.textContent = formatDigit(hora);
$minutes.textContent = formatDigit(minutos);
$seconds.textContent = formatDigit(segundos);
