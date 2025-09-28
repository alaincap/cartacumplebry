// Mensajes de la carta
const mensajes = [
  "🎉 ¡Feliz Cumpleaños Brayan! Hoy es tu día especial y quiero que lo disfrutes al máximo 😎🎂",
  "🌟 Que cada momento esté lleno de alegría, videojuegos, anime y muchas risas 🎮✨",
  "💌 Que este año te traiga aventuras increíbles y momentos inolvidables con tus amigos y familia 💖",
  "🔥 ¡Sigue brillando, alcanzando tus sueños y celebrando cada día! ¡Feliz Cumpleaños! 🎊🎈"
];

let index = 0;
const mensajeDiv = document.getElementById("mensaje");
const btnSiguiente = document.getElementById("siguiente");
const btnAtras = document.getElementById("atras");
const btnCerrar = document.getElementById("cerrar");

// Mostrar mensaje inicial
mensajeDiv.textContent = mensajes[index];

// Función actualizar mensaje
function actualizarMensaje() {
  mensajeDiv.textContent = mensajes[index];
}

// Botones
btnSiguiente.addEventListener("click", () => {
  if(index < mensajes.length - 1) index++;
  actualizarMensaje();
});

btnAtras.addEventListener("click", () => {
  if(index > 0) index--;
  actualizarMensaje();
});

btnCerrar.addEventListener("click", () => {
  alert("¡Cierre de la carta! 🎉");
  window.location.href = "login.html"; // Regresa al login
});

// Confetti sencillo con Canvas
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const confetti = [];
const confettiCount = 150;

for(let i=0; i<confettiCount; i++){
  confetti.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 6 + 4,
    d: Math.random() * confettiCount,
    color: `hsl(${Math.random()*360}, 100%, 50%)`,
    tilt: Math.random() * 10 - 10,
    tiltAngleIncrement: Math.random() * 0.07 + 0.05
  });
}

function drawConfetti(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  confetti.forEach(c => {
    ctx.beginPath();
    ctx.lineWidth = c.r / 2;
    ctx.strokeStyle = c.color;
    ctx.moveTo(c.x + c.tilt + c.r/4, c.y);
    ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r/4);
    ctx.stroke();
  });
  updateConfetti();
  requestAnimationFrame(drawConfetti);
}

function updateConfetti(){
  confetti.forEach((c,i)=>{
    c.tiltAngle += c.tiltAngleIncrement;
    c.y += (Math.cos(c.d) + 3 + c.r/2)/2;
    c.tilt = Math.sin(c.tiltAngle) * 15;

    if(c.y > canvas.height){
      c.x = Math.random() * canvas.width;
      c.y = -20;
    }
  });
}

// Ajuste al redimensionar
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

drawConfetti();
