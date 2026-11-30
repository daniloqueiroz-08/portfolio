const song = new Audio("iwatodai.mp3");
song.volume = 0.5;
song.loop = true;

const tocar = document.getElementById("tocar");
const pausar = document.getElementById("pausar");
const statusMusica = document.getElementById("music");

function atualizarTexto() {
  if (!song.paused && !song.ended) {
    statusMusica.textContent = "Agora tocando - Iwatodai Dorm (from Persona 3)";
  } else {
    statusMusica.textContent = "Agora tocando - nada";
  }
}

song.addEventListener("play", atualizarTexto);
song.addEventListener("pause", atualizarTexto);
song.addEventListener("ended", atualizarTexto);

window.addEventListener("DOMContentLoaded", () => {
  song.play().catch(() => {
    atualizarTexto();
  });
});

tocar.addEventListener("click", () => {
  song.play().catch((erro) => {
    console.error("Erro ao reproduzir:", erro);
  });
});

pausar.addEventListener("click", () => {
  song.pause();
});