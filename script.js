const scoreState = {
  player: 0,
  opponent: 0
};

const playerScoreElement = document.getElementById("player-score");
const opponentScoreElement = document.getElementById("opponent-score");
const statusElement = document.getElementById("status");
const choiceButtons = document.querySelectorAll(".choice-button");
const resetButton = document.getElementById("reset-button");

function renderScores() {
  playerScoreElement.textContent = String(scoreState.player);
  opponentScoreElement.textContent = String(scoreState.opponent);
}

function addScore(side, amount) {
  if (side in scoreState) {
    scoreState[side] += amount;
    renderScores();
  }
}

function clearSelection() {
  choiceButtons.forEach(function (button) {
    button.classList.remove("is-selected");
  });
}

const choices = ["rock", "paper", "scissors"];

const beats = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper"
};

function getComputerChoice() {
  return choices[Math.floor(Math.random() * choices.length)];
}

function formatChoice(choice) {
  return choice.charAt(0).toUpperCase() + choice.slice(1);
}

function getResult(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return "Tie";
  }
  return beats[playerChoice] === computerChoice ? "You win!" : "Computer wins!";
}

function selectChoice(choice) {
  clearSelection();
  const button = document.querySelector('[data-choice="' + choice + '"]');
  if (button) {
    button.classList.add("is-selected");

    const playerChoice = choice.toLowerCase();
    const computerChoice = getComputerChoice();
    const result = getResult(playerChoice, computerChoice);

    if (result === "You win!") {
      addScore("player", 1);
    } else if (result === "Computer wins!") {
      addScore("opponent", 1);
    }

    statusElement.textContent =
      "You chose " + formatChoice(playerChoice) +
      ". Computer chose " + formatChoice(computerChoice) +
      ". " + result;
  }
}

function resetScores() {
  scoreState.player = 0;
  scoreState.opponent = 0;
  clearSelection();
  statusElement.textContent = "Choose an option";
  renderScores();
}

choiceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectChoice(button.dataset.choice);
  });
});

resetButton.addEventListener("click", resetScores);

renderScores();