const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;
let snake;
let direction;
let score;
let game = null;
let food;

// DOM elements
const startScreen = document.getElementById("startScreen");
const gameOverScreen = document.getElementById("gameOverScreen");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const greeting = document.getElementById("greeting");
const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("highScore");

// Local storage
let playerName = localStorage.getItem("playerName");
let highScore = localStorage.getItem("highScore") || 0;

highScoreText.innerText = "High Score: " + highScore;

// If player already exists → skip name screen
if (playerName) {
    startScreen.classList.add("hidden");
    greeting.innerText = `Welcome back, ${playerName}! 🎮`;
    startGameLoop();
}

// Start button event
startBtn.addEventListener("click", () => {
    const nameInput = document.getElementById("nameInput").value.trim();
    playerName = nameInput || "Player";

    localStorage.setItem("playerName", playerName);

    greeting.innerText = `Welcome, ${playerName}! 🎮`;
    startScreen.classList.add("hidden");

    startGameLoop();
});

// Restart button event
restartBtn.addEventListener("click", () => {
    gameOverScreen.classList.add("hidden");
    startGameLoop();
});

document.addEventListener("keydown", changeDirection);

function startGameLoop() {
    if (game) clearInterval(game);
    initGame();
    game = setInterval(drawGame, 100);
}

function initGame() {
    snake = [{ x: 240, y: 240 }];
    direction = "RIGHT";
    score = 0;
    food = generateFood();
    scoreText.innerText = "Score: 0";
}

function generateFood() {
    return {
        x: Math.floor(Math.random() * (canvas.width / box)) * box,
        y: Math.floor(Math.random() * (canvas.height / box)) * box
    };
}

function changeDirection(event) {
    if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    else if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    else if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
    else if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
}

function drawGame() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    ctx.fillStyle = "#22c55e";
    snake.forEach(segment => {
        ctx.fillRect(segment.x, segment.y, box, box);
    });

    // Draw food
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(food.x, food.y, box, box);

    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "LEFT") headX -= box;
    if (direction === "UP") headY -= box;
    if (direction === "RIGHT") headX += box;
    if (direction === "DOWN") headY += box;

    // Collision check
    if (
        headX < 0 || headY < 0 ||
        headX >= canvas.width || headY >= canvas.height ||
        collision(headX, headY, snake)
    ) {
        endGame();
        return;
    }

    let newHead = { x: headX, y: headY };

    if (headX === food.x && headY === food.y) {
        score++;
        scoreText.innerText = "Score: " + score;

        if (score > highScore) {
            highScore = score;
            localStorage.setItem("highScore", highScore);
            highScoreText.innerText = "High Score: " + highScore;
        }

        food = generateFood();
    } else {
        snake.pop();
    }

    snake.unshift(newHead);
}

function collision(x, y, array) {
    for (let i = 1; i < array.length; i++) {
        if (x === array[i].x && y === array[i].y) {
            return true;
        }
    }
    return false;
}

function endGame() {
    clearInterval(game);
    game = null;
    gameOverScreen.classList.remove("hidden");
}