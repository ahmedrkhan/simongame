let userseq = [];
let gameseq = [];
let btns = ["green", "red", "blue", "purple"];

let h3 = document.querySelector("h3");
let allbtns = document.querySelectorAll(".btn");

let level = 0;
let game = false;
let acceptingInput = false;
let readyToStart = true;

document.addEventListener("click", function () {
    if (readyToStart) {
        game = true;
        level = 0;
        gameseq = [];
        userseq = [];
        acceptingInput = false;
        readyToStart = false;

        levelUp(); // no delay
    }
});

// Flash effects
function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(() => btn.classList.remove("userflash"), 250);
}

function gameflash(btn) {
    btn.classList.add("gameflash");
    setTimeout(() => btn.classList.remove("gameflash"), 250);
}

// Level up
function levelUp() {
    userseq = [];
    level++;
    h3.innerText = `Level: ${level}`;

    let randColor = btns[Math.floor(Math.random() * 4)];
    gameseq.push(randColor);

    acceptingInput = false;

    let btn = document.querySelector(`#${randColor}`);
    gameflash(btn);

    // allow input after flash
    setTimeout(() => {
        acceptingInput = true;
    }, 300);
}
function gameOverEffect() {
    document.body.classList.add("game-over");
    setTimeout(() => {
        document.body.classList.remove("game-over");
        h3.innerText = "Game Over  ,Tap Anywhere To Start Again"
    }, 5000);
}
// Play full sequence
function playSequence() {
    acceptingInput = false;

    let i = 0;
    let interval = setInterval(() => {
        let color = gameseq[i];
        let btn = document.querySelector(`#${color}`);
        gameflash(btn);

        i++;

        if (i >= gameseq.length) {
            clearInterval(interval);
            acceptingInput = true;
        }
    }, 600);
}

// Handle user input
for (let btn of allbtns) {
    btn.addEventListener("click", function (e) {
        e.stopPropagation(); // 👈 THIS is the fix

        if (!game || !acceptingInput) return;

        let userclr = btn.getAttribute("id");
        userseq.push(userclr);

        userflash(btn);
        checkAns();
    });
}

// Check answer
function checkAns() {
    let idx = userseq.length - 1;

    if (userseq[idx] !== gameseq[idx]) {
        h3.innerText = `Game Over at Level ${level}. Tap anywhere to restart`;

        gameOverEffect(); // 👈 add this

        game = false;
        readyToStart = true; // 👈 allow next click to restart
        acceptingInput = false;

        return;
    }

    if (userseq.length === gameseq.length) {
        setTimeout(levelUp, 1500);
    }
}