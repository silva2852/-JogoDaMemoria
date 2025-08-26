const emojis = ['🐶', '🐱', '🦊', '🐻', '🐸', '🐵', '🦁', '🐯'];
let cards = [];
let firstCard = null;
let lockBoard = false;
let matchedPairs = 0;

const grid = document.getElementById("grid");
const startButton = document.getElementById("start-button");
const endScreen = document.getElementById("end-screen");
const restartButton = document.getElementById("restart-button");

function shuffle(array) {
  return array.sort(() => 0.5 - Math.random());
}

function createCards() {
  const shuffled = shuffle([...emojis, ...emojis]);
  grid.innerHTML = "";

  shuffled.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">${emoji}</div>
        <div class="card-back"></div>
      </div>
    `;

    card.addEventListener("click", () => flipCard(card, emoji));
    grid.appendChild(card);
  });

  cards = document.querySelectorAll(".card");
  matchedPairs = 0;
  firstCard = null;
  lockBoard = false;
}

function flipCard(card, emoji) {
  if (lockBoard || card.classList.contains("flipped")) return;

  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = { card, emoji };
  } else {
    if (firstCard.emoji === emoji) {
      matchedPairs++;
      if (matchedPairs === emojis.length) {
        setTimeout(() => {
          endScreen.classList.remove("hidden");
        }, 500);
      }
      firstCard = null;
    } else {
      lockBoard = true;
      setTimeout(() => {
        card.classList.remove("flipped");
        firstCard.card.classList.remove("flipped");
        firstCard = null;
        lockBoard = false;
      }, 1000);
    }
  }
}

startButton.addEventListener("click", () => {
  startButton.classList.add("hidden");
  endScreen.classList.add("hidden");
  createCards();
});

restartButton.addEventListener("click", () => {
  endScreen.classList.add("hidden");
  createCards();
});
