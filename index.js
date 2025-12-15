const gameBoard = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restart-Btn");

const icons = ["🍎", "🍌", "🍇", "🍓", "🍍", "🙈"];
let cards = [...icons, ...icons]; //duplicate icons for pairs
//shuffle cards
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// render board
function createBoard() {
  gameBoard.innerHTML = ""; // clear the board before creating new cards
  shuffle(cards).forEach((icon) => {
    const card = document.createElement("div"); // creates each div for card
    card.classList.add("card"); // attach the css class to style the card
    card.textContent = icon; // define the card's visible content
    card.dataset.icon = icon; // store the icon value for comparison
    card.addEventListener("click", flipCard); // add click event to each card
    gameBoard.appendChild(card); // add card to the game board
  });
}

createBoard();

let flippedCards = [];
let lockBoard = false;

function flipCard() {
  console.log(this);
  if (lockBoard || this.classList.contains("flipped")) return;
  this.classList.add("flipped");
  flippedCards.push(this);
  if (flippedCards.length === 2) {
    checkForMatch();
  }
}

let attemps = 0;
const scoreDisplay = document.createElement("p");
document.body.insertBefore(scoreDisplay, gameBoard);

function updateScore() {
  scoreDisplay.textContent = `Attempts: ${attemps}`;
}

updateScore();

function checkForMatch() {
  const [card1, card2] = flippedCards;
  attemps++;
  updateScore();

  if (card1.dataset.icon === card2.dataset.icon) {
    flippedCards = [];
  } else {
    lockBoard = true;
    setTimeout(() => {
      card1.classList.remove("flipped");
      card2.classList.remove("flipped");
      flippedCards = [];
      lockBoard = false;
    }, 1000);
  }
}

restartBtn.addEventListener("click", () => {
  attemps = 0;
  updateScore();
  flippedCards = [];
  lockBoard = false;
  createBoard();
});

function checkWin() {
  const allFlipped = [...document.querySelectorAll(".card")].every((card) =>
    card.classList.contains("flipped")
  );

  if (allFlipped) {
    setTimeout(() => {
      alert(`Congratulations! You won in ${attemps} attempts.`);
    }, 500);
  }
}
checkWin();
