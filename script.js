const symbols = ["🍒", "🍋", "🍇", "🍉", "🔔", "7️⃣"];
const reels = [...document.querySelectorAll(".reel")];
const playButton = document.querySelector("#playButton");
const result = document.querySelector("#result");
const attemptsDisplay = document.querySelector("#attempts");
const playerNameDisplay = document.querySelector("#playerName");

const player = prompt("Введіть ваше ім’я:")?.trim() || "Гравець";
playerNameDisplay.textContent = player;
let attemptsLeft = 3;
let spinning = false;
let gameOver = false;

function spin() {
  if (spinning) return;

  if (gameOver) {
    attemptsLeft = 3;
    attemptsDisplay.textContent = attemptsLeft;
    gameOver = false;
    playButton.textContent = "Грати";
  }

  spinning = true;
  playButton.disabled = true;
  result.textContent = "Крутиться...";
  document.querySelector("#reels").classList.add("spinning");

  setTimeout(() => {
    const outcome = reels.map(() => symbols[Math.floor(Math.random() * symbols.length)]);
    reels.forEach((reel, index) => {
      reel.textContent = outcome[index];
    });

    attemptsLeft--;
    attemptsDisplay.textContent = attemptsLeft;
    document.querySelector("#reels").classList.remove("spinning");

    if (outcome.every(symbol => symbol === outcome[0])) {
      result.textContent = `Виграш, ${player}! 🎉`;
      gameOver = true;
    } else if (attemptsLeft === 0) {
      result.textContent = `${player}, спроби закінчилися`;
      gameOver = true;
    } else {
      result.textContent = "Немає виграшу. Спробуйте ще!";
    }

    if (gameOver) playButton.textContent = "Грати знову";
    playButton.disabled = false;
    spinning = false;
  }, 900);
}

playButton.addEventListener("click", spin);
