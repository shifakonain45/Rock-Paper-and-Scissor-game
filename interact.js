let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.getElementById("msg");
const userScorePara = document.getElementById("userscore");
const compScorePara = document.getElementById("compscore");
const resetBtn = document.getElementById("resetBtn");
const compRock = document.getElementById("rock");
const compPaper = document.getElementById("paper");
const compScissor = document.getElementById("scissor");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    msg.innerText = "It's a Draw!";
    msg.style.color = "blue";
};

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        msg.style.color = "lime";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
        msg.style.color = "red";
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.id;
        const compChoice = genCompChoice();
        blinkComputerChoice(compChoice);

        if (userChoice === compChoice) {
            drawGame();
        } else {
            let userWin = true;

            if (userChoice === "rock") {
                userWin = compChoice === "paper" ? false : true;
            } else if (userChoice === "paper") {
                userWin = compChoice === "scissor" ? false : true;
            } else {
                userWin = compChoice === "rock" ? false : true;
            }

            showWinner(userWin, userChoice, compChoice);
        }
    });
});

/* RESET BUTTON */
resetBtn.addEventListener("click", () => {
    userScore = 0;
    compScore = 0;
    userScorePara.innerText = 0;
    compScorePara.innerText = 0;
    msg.innerText = "Play Your Move";
    msg.style.color = "#030218";
});

const blinkComputerChoice = (choice) => {
    let selectedElement;

    if (choice === "rock") selectedElement = compRock;
    else if (choice === "paper") selectedElement = compPaper;
    else selectedElement = compScissor;

    // Add blink class
    selectedElement.classList.add("blink");

    // Remove blink after animation
    setTimeout(() => {
        selectedElement.classList.remove("blink");
    }, 600);
};