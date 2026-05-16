const homeScreen =
document.getElementById("homeScreen");

const gameContainer =
document.getElementById("gameContainer");

const player =
document.getElementById("player");

const enemy =
document.getElementById("enemy");

const scoreText =
document.getElementById("score");

const gameOver =
document.getElementById("gameOver");

const winScreen =
document.getElementById("winScreen");

let playerX = 145;
let enemyY = -120;
let enemyX = 145;
let score = 0;
let gameRunning = false;

// MULAI GAME
function startGame(){

    homeScreen.style.display =
    "none";

    gameContainer.style.display =
    "flex";

    gameRunning = true;

    score = 0;
    scoreText.innerHTML = score;

    enemyY = -120;
    enemyX = randomLane();

    gameLoop();
}

// GERAK MOBIL
document.addEventListener(
"keydown",
function(e){

if(!gameRunning) return;

// KIRI
if(
e.key === "ArrowLeft" ||
e.key === "a"
){
    if(playerX > 45){
        playerX -= 100;
    }
}

// KANAN
if(
e.key === "ArrowRight" ||
e.key === "d"
){
    if(playerX < 245){
        playerX += 100;
    }
}

player.style.left =
playerX + "px";

});

// RANDOM JALUR
function randomLane(){

    return (
        Math.floor(
            Math.random() * 3
        ) * 100
    ) + 45;
}

// GAME LOOP
function gameLoop(){

    if(!gameRunning) return;

    // GERAK MUSUH
    enemyY += 7;

    enemy.style.top =
    enemyY + "px";

    enemy.style.left =
    enemyX + "px";

    // DETEKSI TABRAKAN
    let playerRect =
    player.getBoundingClientRect();

    let enemyRect =
    enemy.getBoundingClientRect();

    if(
        playerRect.left <
        enemyRect.right &&

        playerRect.right >
        enemyRect.left &&

        playerRect.top <
        enemyRect.bottom &&

        playerRect.bottom >
        enemyRect.top
    ){

        gameRunning = false;

        gameOver.style.display =
        "block";

        return;
    }

    // SKOR
    if(enemyY > 650){

        enemyY = -120;

        enemyX =
        randomLane();

        score++;

        scoreText.innerHTML =
        score;

        // MENANG
        if(score >= 15){

            gameRunning =
            false;

            winScreen.style.display =
            "block";

            return;
        }
    }

    requestAnimationFrame(
        gameLoop
    );
}

// RESTART GAME
function restartGame(){

    location.reload();

}