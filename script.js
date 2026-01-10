let score = 0;
let timeLeft = 30;
let emojiInterval;
let timerInterval;

// Sound effects
const popSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-game-ball-tap-2073.mp3");
const endSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-arcade-retro-game-over-213.wav");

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
        popSound.currentTime = 0;
        popSound.play();

        score++;
        scoreEl.innerText = score;

        createBurst(emoji);
        screenShake();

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

    endSound.play();

    startBtn.disabled = false;
    startBtn.innerText = "Play Again 🔁";

    alert("🎉 Time's up!\nYour Score: " + score);
}

function clearEmojis() {
    document.querySelectorAll(".emoji").forEach(e => e.remove());
}

/* 💥 Score burst effect */
function createBurst(emoji) {
    const burst = document.createElement("div");
    burst.className = "burst";
    burst.innerText = "+1";

    burst.style.left = emoji.style.left;
    burst.style.bottom = "60px";

    document.body.appendChild(burst);

    setTimeout(() => burst.remove(), 600);
}

/* 📳 Screen shake */
function screenShake() {
    document.body.classList.add("shake");
    setTimeout(() => document.body.classList.remove("shake"), 200);
}
