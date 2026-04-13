let userseq = [];
let gameseq = [];
let btns = ["green", "red", "blue", "purple"];

let h3 = document.querySelector("h3");
let level = 0;
let game = false;

// Start game
document.addEventListener("keypress", function () {
    if (!game) {
        game = true;
        levelUp();
    }
});

// User flash
function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(() => btn.classList.remove("userflash"), 250);
}

// Game flash
function gameflash(btn) {
    btn.classList.add("gameflash");
    setTimeout(() => btn.classList.remove("gameflash"), 250);
}

// Level up logic
function levelUp() {
    userseq = []; // reset user seq for new level
    level++;
    h3.innerText = `Level: ${level}`;

    let ranInx = Math.floor(Math.random() * 4);
    let ranClr = btns[ranInx];
    let ranbtn = document.querySelector(`.${ranClr}`);

    gameseq.push(ranClr);
    gameflash(ranbtn);
}

// Check user input
function checkAns() {
    let idx = userseq.length - 1;

    // Wrong input
    if (userseq[idx] !== gameseq[idx]) {
        h3.innerText = `Game Over at Level ${level}. Press Any Key to Restart`;

        resetGame();
        return;
    }

    // User finished the sequence correctly
    if (userseq.length === gameseq.length) {
        setTimeout(levelUp, 800);
    }
}

// Reset game
function resetGame() {
    game = false;
    level = 0;
    userseq = [];
    gameseq = [];
}

// User button clicks
let allbtns = document.querySelectorAll(".btn");
for (let btn of allbtns) {
    btn.addEventListener("click", function () {
        let userclr = btn.getAttribute("id");
        userseq.push(userclr);
        userflash(btn);
        checkAns();
    });
}
 