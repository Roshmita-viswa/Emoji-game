let score = 0;
let timeLeft = 30;
let emojiInterval;
let timerInterval;

const emojis = ["🔥", "💎", "😈", "🎈", "⭐", "🍭", "💥"];

const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("startBtn");

startBtn.onclick = startGame;

function startGame() {
    score = 0;
    timeLeft = 30;
    scoreEl.innerText = score;
    timeEl.innerText = timeLeft;

    clearEmojis();

    emojiInterval = setInterval(createEmoji, 700);
    timerInterval = setInterval(updateTimer, 1000);

    startBtn.disabled = true;
    startBtn.innerText = "Playing...";
}

function updateTimer() {
    timeLeft--;
    timeEl.innerText = timeLeft;

    if (timeLeft <= 0) {
        endGame();
    }
}

function createEmoji() {
    const emoji = document.createElement("div");
    emoji.classList.add("emoji");
    emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    emoji.style.left = Math.random() * (window.innerWidth - 40) + "px";
    emoji.style.animationDuration = Math.random() * 3 + 3 + "s";

    emoji.onclick = () => {
        score++;
        scoreEl.innerText = score;
        emoji.remove();
    };

    document.body.appendChild(emoji);

    setTimeout(() => {
        if (document.body.contains(emoji)) {
            emoji.remove();
        }
    }, 6000);
}

function endGame() {
    clearInterval(emojiInterval);
    clearInterval(timerInterval);
    clearEmojis();

    startBtn.disabled = false;
    startBtn.innerText = "Play Again 🔁";

    alert("🎉 Time's up!\nYour Score: " + score);
}

function clearEmojis() {
    document.querySelectorAll(".emoji").forEach(e => e.remove());
}
