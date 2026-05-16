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

// START GAME
function startGame(){

    homeScreen.style.display = "none";
    gameContainer.style.display = "flex";

    gameRunning = true;

    score = 0;
    scoreText.innerHTML = score;

    enemyY = -120;
    enemyX = randomLane();

    gameLoop();
}

// KEYBOARD PC
document.addEventListener("keydown", function(e){

    if(!gameRunning) return;

    if(e.key === "ArrowLeft" || e.key === "a"){
        moveLeft();
    }

    if(e.key === "ArrowRight" || e.key === "d"){
        moveRight();
    }
});

// TOUCH HP (SWIPE)
let startX = 0;

document.addEventListener("touchstart", function(e){
    startX = e.touches[0].clientX;
});

document.addEventListener("touchend", function(e){

    let endX = e.changedTouches[0].clientX;

    if(startX - endX > 50){
        moveLeft();
    }

    if(endX - startX > 50){
        moveRight();
    }
});

// GERAK
function moveLeft(){
    if(playerX > 45){
        playerX -= 100;
    }

    player.style.left = playerX + "px";
}

function moveRight(){
    if(playerX < 245){
        playerX += 100;
    }

    player.style.left = playerX + "px";
}

function randomLane(){
    return (Math.floor(Math.random() * 3) * 100) + 45;
}

// GAME LOOP
function gameLoop(){

    if(!gameRunning) return;

    enemyY += 7;

    enemy.style.top = enemyY + "px";
    enemy.style.left = enemyX + "px";

    let playerRect =
    player.getBoundingClientRect();

    let enemyRect =
    enemy.getBoundingClientRect();

    // TABRAKAN
    if(
        playerRect.left < enemyRect.right &&
        playerRect.right > enemyRect.left &&
        playerRect.top < enemyRect.bottom &&
        playerRect.bottom > enemyRect.top
    ){

        gameRunning = false;
        gameOver.style.display = "block";
        return;
    }

    // SKOR
    if(enemyY > 650){

        enemyY = -120;
        enemyX = randomLane();

        score++;
        scoreText.innerHTML = score;

        // MENANG
        if(score >= 15){

            gameRunning = false;
            winScreen.style.display = "block";
            return;
        }
    }

    requestAnimationFrame(gameLoop);
}

function restartGame(){
    location.reload();
}
