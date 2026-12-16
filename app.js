// Zubi Logística · Calculadora de portes

const TARIFAS = {
  base: 4,        // euros por envío
  porKg: 0.5,     // euros por kilo
  porKm: 0.02,    // euros por kilómetro
  urgente: 1.5,   // multiplicador del envío urgente
};

const MAX_HISTORIAL = 8;

// ----- Mensajes de la interfaz -----

// Mensaje que mantiene Alumno 1

const MENSAJE_VACIO = "Introduce el peso (kg) y la distancia (km) / Sartu pisua eta distantzia";

// Mensaje que mantiene Alumno 2
const MENSAJE_ERROR = "El peso y la distancia deben ser mayores que 0 / Balioek 0 baino handiagoak izan behar dute";

// Mensaje que mantiene Alumno 3
const MENSAJE_OK = "Precio calculado correctamente / Prezioa kalkulatuta";

// ----- Lógica -----

const historial = [];

function calcularPrecio(peso, distancia, urgente) {
  let total = TARIFAS.base + peso * TARIFAS.porKg + distancia * TARIFAS.porKm;
  if (urgente) total *= TARIFAS.urgente;
  total = Math.max(total, 5); // precio mínimo de 5 €
  if (peso > 20) total *= 0.9; // 10 % de descuento por volumen
    total *= 1.21;                      // IVA del 21 %
  return Math.round(total * 100) / 100;
}

function pintarHistorial() {
  const lista = document.getElementById("historial");
  lista.innerHTML = historial
    .map(c => `<li>${c.peso} kg · ${c.distancia} km${c.urgente ? " · urgente" : ""}: <strong>${c.precio.toFixed(2)} €</strong></li>`)
    .join("");
}

document.getElementById("formulario").addEventListener("submit", evento => {
  evento.preventDefault();
  const campoPeso = document.getElementById("peso");
  const campoDistancia = document.getElementById("distancia");
  const urgente = document.getElementById("urgente").checked;
  const mensaje = document.getElementById("mensaje");
  const resultado = document.getElementById("resultado");

  mensaje.className = "mensaje";
  resultado.textContent = "";

  if (campoPeso.value === "" || campoDistancia.value === "") {
    mensaje.textContent = MENSAJE_VACIO;
    return;
  }

  const peso = Number(campoPeso.value);
  const distancia = Number(campoDistancia.value);

  if (peso <= 0 || distancia <= 0) {
    mensaje.textContent = MENSAJE_ERROR;
    return;
  }

  const precio = calcularPrecio(peso, distancia, urgente);
  resultado.textContent = `${precio.toFixed(2)} €`;
  mensaje.textContent = MENSAJE_OK;
  mensaje.classList.add("ok");

  historial.unshift({ peso, distancia, urgente, precio });
  if (historial.length > MAX_HISTORIAL) historial.pop();
  pintarHistorial();
});
