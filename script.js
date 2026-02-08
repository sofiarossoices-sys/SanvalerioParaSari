const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

if (musicBtn && music) {
  musicBtn.addEventListener("click", () => {
    music.volume = 0.6; // no te rompe los oídos
    music.play().catch(err => {
      console.log("Error al reproducir:", err);
    });

    musicBtn.style.opacity = "0";
    musicBtn.style.pointerEvents = "none";
  });
}

const noBtn = document.getElementById("noBtn");
const yesBtn = document.querySelector(".yes");

let cooldown = false;
const escapeDistance = 300; // cuánto se mueve el NO

// Inicializamos el NO dentro de su contenedor
noBtn.style.position = "absolute";
noBtn.style.top = "0px";
noBtn.style.left = "160px"; // posición inicial

// Función que mueve el NO
function moveButton(x, y) {
  if (cooldown) return;

  const rect = noBtn.getBoundingClientRect();
  const btnX = rect.left + rect.width / 2;
  const btnY = rect.top + rect.height / 2;

  const dx = btnX - x;
  const dy = btnY - y;
  const dist = Math.hypot(dx, dy);

  if (dist < 100) {
    cooldown = true;

    const angle = Math.atan2(dy, dx);

    // nueva posición relativa a la sección
    const parentRect = noBtn.parentElement.getBoundingClientRect();

    let newLeft = rect.left + Math.cos(angle) * escapeDistance - parentRect.left;
    let newTop  = rect.top  + Math.sin(angle) * escapeDistance - parentRect.top;

    // limitar movimiento dentro de la sección
    newLeft = Math.max(0, Math.min(parentRect.width - rect.width, newLeft));
    newTop  = Math.max(0, Math.min(parentRect.height - rect.height, newTop));

    noBtn.style.left = `${newLeft}px`;
    noBtn.style.top  = `${newTop}px`;

    setTimeout(() => cooldown = false, 90);
  }
}

// Mover según cursor o touch
const container = noBtn.parentElement;
container.addEventListener("mousemove", e => moveButton(e.clientX, e.clientY));
container.addEventListener("touchmove", e => {
  const t = e.touches[0];
  moveButton(t.clientX, t.clientY);
}, { passive: true });

// Función Sí
function sayYes() {
  document.getElementById("response").innerText = "Ya sabía";
  document.getElementById("love").innerText = "Te amo loqui";

  if (navigator.vibrate) navigator.vibrate([200,100,200]);

  for (let i=0; i<25; i++) createHeart();
}

// Corazones
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "❤";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 2 + 3) + "s";

  document.getElementById("hearts-container").appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}