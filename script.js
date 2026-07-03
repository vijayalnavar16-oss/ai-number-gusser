// Generate random number (1-100)
let secretNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 10;
let score = 100;
let history = [];
let seconds = 0;
let gameOver = false;

// Timer
setInterval(() => {
    if (!gameOver) {
        seconds++;

        let min = Math.floor(seconds / 60);
        let sec = seconds % 60;

        document.getElementById("timer").textContent =
            `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
    }
}, 1000);

// Guess Function
function checkGuess() {

    if (gameOver) return;

    const input = document.getElementById("guessInput");
    const result = document.getElementById("result");

    let guess = parseInt(input.value);

    // Empty input
    if (isNaN(guess)) {
        result.innerHTML = "⚠ Please enter a number.";
        input.focus();
        return;
    }

    // Range check
    if (guess < 1 || guess > 100) {
        result.innerHTML = "⚠ Enter a number between 1 and 100.";
        input.value = "";
        input.focus();
        return;
    }

    // Duplicate guess
    if (history.includes(guess)) {
        result.innerHTML = "⚠ You already guessed " + guess;
        input.value = "";
        input.focus();
        return;
    }

    history.push(guess);
    document.getElementById("guessHistory").innerHTML = history.join(", ");

    attempts--;
    score = Math.max(score - 10, 0);

    document.getElementById("attempts").innerHTML = attempts;
    document.getElementById("score").innerHTML = score;

    if (guess === secretNumber) {

        result.innerHTML =
            `🎉 Congratulations!<br><br>
            You guessed the number <b>${secretNumber}</b>.<br>
            🏆 Score : ${score}`;

        gameOver = true;
        document.querySelector(".input-area button").disabled = true;

    } else if (guess < secretNumber) {

        result.innerHTML = "📉 Too Low! Try a bigger number.";

    } else {

        result.innerHTML = "📈 Too High! Try a smaller number.";

    }

    if (attempts === 0 && !gameOver) {

        result.innerHTML =
            `😢 Game Over!<br><br>The secret number was <b>${secretNumber}</b>`;

        gameOver = true;
        document.querySelector(".input-area button").disabled = true;
    }

    input.value = "";
    input.focus();
}

// New Game
function newGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;

    attempts = 10;
    score = 100;
    history = [];
    seconds = 0;
    gameOver = false;

    document.getElementById("attempts").innerHTML = attempts;
    document.getElementById("score").innerHTML = score;
    document.getElementById("timer").innerHTML = "00:00";
    document.getElementById("guessHistory").innerHTML = "No guesses yet";
    document.getElementById("result").innerHTML = "🍀 Good Luck!";
    document.getElementById("guessInput").value = "";

    document.querySelector(".input-area button").disabled = false;

    document.getElementById("guessInput").focus();
}

// ENTER key support
document.getElementById("guessInput").addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        event.preventDefault();
        checkGuess();
    }

});

// Focus when page opens
window.onload = function () {
    document.getElementById("guessInput").focus();
};