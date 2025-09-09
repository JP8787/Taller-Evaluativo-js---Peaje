import Peaje from "./peaje.js";

const peaje = new Peaje();


const btnAbrir   = document.getElementById("btnAbrir");
const btnCerrar  = document.getElementById("btnCerrar");
const imgAuto    = document.getElementById("imgAuto");
const imgBus     = document.getElementById("imgBus");
const imgCamion  = document.getElementById("imgCamion");
const cardAuto   = document.getElementById("cardAuto");
const cardBus    = document.getElementById("cardBus");
const cardCamion = document.getElementById("cardCamion");

const inpAutos    = document.getElementById("inpAutos");
const inpBuses    = document.getElementById("inpBuses");
const inpCamiones = document.getElementById("inpCamiones");
const inpTotal    = document.getElementById("inpTotal");


function setVehiculosHabilitados(habilitar) {
  [cardAuto, cardBus, cardCamion].forEach(c => c.classList.toggle("disabled", !habilitar));
  [imgAuto, imgBus, imgCamion].forEach(img => img.style.pointerEvents = habilitar ? "auto" : "none");
}

function pintar() {
  const { autos, buses, camiones, total } = peaje.datos();
  inpAutos.value = autos;
  inpBuses.value = buses;
  inpCamiones.value = camiones;
  inpTotal.value = total.toLocaleString("es-CO");
}


btnAbrir.addEventListener("click", () => {
  peaje.abrir();
  pintar();
  btnAbrir.disabled = true;
  btnCerrar.disabled = false;
  setVehiculosHabilitados(true);
});

btnCerrar.addEventListener("click", () => {
  peaje.cerrar();
  btnAbrir.disabled = false;
  btnCerrar.disabled = true;
  setVehiculosHabilitados(false);
});


imgAuto.addEventListener("click",   () => { peaje.registrar("auto");   pintar(); });
imgBus.addEventListener("click",    () => { peaje.registrar("bus");    pintar(); });
imgCamion.addEventListener("click", () => { peaje.registrar("camion"); pintar(); });


setVehiculosHabilitados(false);
pintar();