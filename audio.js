const audio = new Audio("audio.mp3");
audio.volume = 0.7;

const botao = document.getElementById("som");

botao.addEventListener("click", () => {
  audio.currentTime = 0;
  audio.play().catch((erro) => {
    console.error("Erro: ", erro);
  });
});