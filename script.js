const p1 = document.getElementById("player1");
const p2 = document.getElementById("player2");

const score1El = document.getElementById("score1");
const score2El = document.getElementById("score2");

const gameOverBox = document.getElementById("gameOver");
const winnerText = document.getElementById("winnerText");

let score1 = 0;
let score2 = 0;
let gameRunning = true;

const foods = ["🍎","🍕","🍔","🍩","🍟"];

document.addEventListener("keydown", (e) => {
    if (!gameRunning) return;

    if (e.key === "a") p1.style.left = (p1.offsetLeft - 30) + "px";
    if (e.key === "d") p1.style.left = (p1.offsetLeft + 30) + "px";

    if (e.key === "ArrowLeft") p2.style.left = (p2.offsetLeft - 30) + "px";
    if (e.key === "ArrowRight") p2.style.left = (p2.offsetLeft + 30) + "px";
});

function spawnFood() {
    if (!gameRunning) return;

    const food = document.createElement("div");
    food.classList.add("food");
    food.innerText = foods[Math.floor(Math.random() * foods.length)];

    food.style.left = Math.random() * window.innerWidth + "px";
    food.style.top = "0px";

    document.body.appendChild(food);

    let fall = setInterval(() => {
        if (!gameRunning) {
            clearInterval(fall);
            food.remove();
            return;
        }

        food.style.top = food.offsetTop + 5 + "px";

        let f = food.getBoundingClientRect();
        let b1 = p1.getBoundingClientRect();
        let b2 = p2.getBoundingClientRect();

        if (f.bottom >= b1.top && f.left < b1.right && f.right > b1.left) {
            score1++;
            score1El.innerText = score1;
            food.remove();
            clearInterval(fall);
        }
        else if (f.bottom >= b2.top && f.left < b2.right && f.right > b2.left) {
            score2++;
            score2El.innerText = score2;
            food.remove();
            clearInterval(fall);
        }

        if (food.offsetTop > window.innerHeight) {
            endGame();
            clearInterval(fall);
            food.remove();
        }

    }, 30);
}

function endGame() {
    gameRunning = false;
    gameOverBox.style.display = "block";

    if (score1 > score2) winnerText.innerText = "Player 1 Wins!";
    else if (score2 > score1) winnerText.innerText = "Player 2 Wins!";
    else winnerText.innerText = "It's a Draw!";
}

function restartGame() {
    score1 = 0;
    score2 = 0;
    gameRunning = true;

    score1El.innerText = 0;
    score2El.innerText = 0;

    gameOverBox.style.display = "none";
}

setInterval(spawnFood, 900);
