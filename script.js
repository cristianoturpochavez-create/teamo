
const sobre = document.getElementById("sobre");
const botonGalaxia = document.getElementById("botonGalaxia");
const instruccion = document.getElementById("instruccion");
const seccionCarta = document.getElementById("seccionCarta");
const galaxia = document.getElementById("galaxia");
const botonVolver = document.getElementById("botonVolver");
const modal = document.getElementById("modal");
const mensajeRecuerdo = document.getElementById("mensajeRecuerdo");
const fotoAmpliada = document.getElementById("fotoAmpliada");
const cerrarModal = document.getElementById("cerrarModal");
const recuerdos = document.getElementById("recuerdos");
const contador = document.getElementById("contador");

function abrirCarta() {
  const abierta = sobre.classList.toggle("abierto");

  if (abierta) {
    instruccion.textContent = "Tu carta está abierta ❤️";
    botonGalaxia.hidden = false;

    setTimeout(() => {
      sobre.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 120);

  } else {
    instruccion.textContent = "Toca el sobre para descubrir tu carta 💌";
    botonGalaxia.hidden = true;
  }
}

sobre.addEventListener("click", abrirCarta);

sobre.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter" || evento.key === " ") {
    evento.preventDefault();
    abrirCarta();
  }
});

botonGalaxia.addEventListener("click", (evento) => {
  evento.stopPropagation();

  seccionCarta.style.display = "none";
  galaxia.classList.add("activa");
  galaxia.setAttribute("aria-hidden", "false");

  window.scrollTo({ top: 0, behavior: "smooth" });
});

botonVolver.addEventListener("click", () => {
  galaxia.classList.remove("activa");
  galaxia.setAttribute("aria-hidden", "true");

  seccionCarta.style.display = "block";

  window.scrollTo({ top: 0, behavior: "smooth" });
});

// GALERÍA DE 40 CAPTURAS DE PANTALLA

const nombresFotos = [
  "Captura de pantalla 2026-12-08 131507.png",
  "Captura de pantalla 2026-12-08 131547.png",
  "Captura de pantalla 2026-12-08 131600.png",
  "Captura de pantalla 2026-12-08 131724.png",
  "Captura de pantalla 2026-12-08 131737.png",
  "Captura de pantalla 2026-12-08 131749.png",
  "Captura de pantalla 2026-12-08 132458.png",
  "Captura de pantalla 2026-12-08 132525.png",
  "Captura de pantalla 2026-12-08 132537.png",
  "Captura de pantalla 2026-12-08 132550.png",
  "Captura de pantalla 2026-12-08 132601.png",
  "Captura de pantalla 2026-12-08 132805.png",
  "Captura de pantalla 2026-12-08 132818.png",
  "Captura de pantalla 2026-12-08 132833.png",
  "Captura de pantalla 2026-12-08 132847.png",
  "Captura de pantalla 2026-12-08 132859.png",
  "Captura de pantalla 2026-12-08 132912.png",
  "Captura de pantalla 2026-12-08 132922.png",
  "Captura de pantalla 2026-12-08 132934.png",
  "Captura de pantalla 2026-12-08 132947.png",
  "Captura de pantalla 2026-12-08 133154.png",
  "Captura de pantalla 2026-12-08 133204.png",
  "Captura de pantalla 2026-12-08 133214.png",
  "Captura de pantalla 2026-12-08 133341.png",
  "Captura de pantalla 2026-12-08 133510.png",
  "Captura de pantalla 2026-12-08 133521.png",
  "Captura de pantalla 2026-12-08 133532.png",
  "Captura de pantalla 2026-12-08 133544.png",
  "Captura de pantalla 2026-12-08 133554.png",
  "Captura de pantalla 2026-12-08 133616.png",
  "Captura de pantalla 2026-12-08 133736.png",
  "Captura de pantalla 2026-12-08 133745.png",
  "Captura de pantalla 2026-12-08 133753.png",
  "Captura de pantalla 2026-12-08 133809.png",
  "Captura de pantalla 2026-12-08 133813.png",
  "Captura de pantalla 2026-12-08 133823.png",
  "Captura de pantalla 2026-12-08 133833.png",
  "Captura de pantalla 2026-12-08 133851.png",
  "Captura de pantalla 2026-12-08 133858.png",
  "Captura de pantalla 2026-12-08 133907.png",
  "Captura de pantalla 2026-12-08 133914.png"
];

function mostrarRecuerdo(nombre, numero) {
  const tarjeta = document.createElement("button");
  tarjeta.className = "foto";
  tarjeta.type = "button";
  tarjeta.setAttribute("aria-label", `Abrir recuerdo ${numero}`);

  const ruta = `fotos/${nombre}`;

  const imagen = document.createElement("img");
  imagen.src = ruta;
  imagen.alt = `Recuerdo ${numero}`;
  imagen.loading = "lazy";

  imagen.addEventListener("error", () => {
    tarjeta.classList.add("sin-foto");
    imagen.remove();
  });

  const texto = document.createElement("span");
  texto.textContent = `Recuerdo ${numero} ♡`;

  tarjeta.appendChild(imagen);
  tarjeta.appendChild(texto);

  tarjeta.addEventListener("click", () => {
    mensajeRecuerdo.textContent =
      `Recuerdo ${numero}: otro pedacito de nuestra historia. ❤️`;

    fotoAmpliada.src = ruta;
    fotoAmpliada.classList.remove("visible");

    fotoAmpliada.onload = () => {
      fotoAmpliada.classList.add("visible");
    };

    fotoAmpliada.onerror = () => {
      fotoAmpliada.classList.remove("visible");
    };

    modal.classList.add("visible");
    modal.setAttribute("aria-hidden", "false");
  });

  recuerdos.appendChild(tarjeta);
}

nombresFotos.forEach((nombre, indice) => {
  mostrarRecuerdo(nombre, indice + 1);
});

contador.textContent =
  `🌟 ${nombresFotos.length} espacios para nuestros recuerdos 🌟`;

function cerrarRecuerdo() {
  modal.classList.remove("visible");
  modal.setAttribute("aria-hidden", "true");
  fotoAmpliada.removeAttribute("src");
}

cerrarModal.addEventListener("click", cerrarRecuerdo);

modal.addEventListener("click", (evento) => {
  if (evento.target === modal) cerrarRecuerdo();
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") cerrarRecuerdo();
});

// COPOS DE NIEVE

for (let i = 0; i < 45; i++) {
  const copo = document.createElement("div");

  copo.className = "nieve";
  copo.textContent = Math.random() > 0.5 ? "❄" : "✧";
  copo.style.position = "fixed";
  copo.style.top = "-20px";
  copo.style.left = Math.random() * 100 + "vw";
  copo.style.color = "white";
  copo.style.opacity = "0.7";
  copo.style.pointerEvents = "none";
  copo.style.zIndex = "4";
  copo.style.fontSize = (Math.random() * 12 + 8) + "px";
  copo.style.animation =
    `caer ${Math.random() * 7 + 6}s linear ${Math.random() * 5}s infinite`;

  document.body.appendChild(copo);
}

const estiloNieve = document.createElement("style");

estiloNieve.textContent =
  "@keyframes caer { to { transform: translateY(110vh) rotate(360deg); } }";

document.head.appendChild(estiloNieve);
