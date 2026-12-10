let messages = {};
let currentEmotion = "";
let previousIndex = -1;

const emotionNames = {
  feliz: "Feliz", triste: "Triste", confundido: "Confundido",
  enojado: "Enojado", agradecido: "Agradecido", emocionado: "Emocionado"
};

async function loadMessages() {
  try {
    const response = await fetch("mensajes.json");
    if (!response.ok) throw new Error("No se pudo cargar el archivo de mensajes.");
    messages = await response.json();
  } catch (error) {
    document.querySelector(".emotion-section").insertAdjacentHTML(
      "beforeend",
      '<p class="load-error">No se pudieron cargar los mensajes. Comprueba que mensajes.json esté junto a index.html.</p>'
    );
    console.error(error);
  }
}

function showRandomMessage(emotion) {
  const options = messages[emotion];
  if (!options || options.length === 0) return;

  let index;
  do {
    index = Math.floor(Math.random() * options.length);
  } while (options.length > 1 && index === previousIndex);

  previousIndex = index;
  const item = options[index];

  document.getElementById("result-emotion").textContent = "Para cuando te sientes " + emotionNames[emotion].toLowerCase();
  document.getElementById("reflection").textContent = item.reflexion;
  document.getElementById("reference").textContent = item.referencia + " · " + item.libro;

  const result = document.getElementById("result");
  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

document.querySelectorAll(".emotion").forEach(button => {
  button.addEventListener("click", () => {
    currentEmotion = button.dataset.emotion;
    previousIndex = -1;
    showRandomMessage(currentEmotion);
  });
});

document.getElementById("another").addEventListener("click", () => {
  if (currentEmotion) showRandomMessage(currentEmotion);
});

loadMessages();
