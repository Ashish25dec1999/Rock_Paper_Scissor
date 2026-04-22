let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
let msg = document.getElementById("msg");
let userScorePara = document.getElementById("user-score");
let compScorePara = document.getElementById("comp-score");
// let getName = document.getElementById("rock");

const getCompChoice = () => {
    let options = ["rock", "paper", "scissors"];
    let getIndex = Math.floor(Math.random() * 3);
    return options[getIndex];
}

const drawGame = () => {
    console.log("Game was draw.");
    msg.innerText = "Game draw, please play again...";
    msg.style.backgroundColor = "black";
    msg.style.display = "inline";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        console.log("You won!");
         userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You won! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        msg.style.display = "inline";
    } else {
        console.log("You lose.");
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You loose. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
        msg.style.display = "inline";
    }
}

const playGame = (userChoice) => {
    console.log("User Choice: ", userChoice);
    const compChoice = getCompChoice();
    console.log("Computer Choice:", compChoice);

    if (userChoice === compChoice) {
        //Draw game;
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            //Computer choice - scissors or paper;
            userWin = compChoice === "scissors" ? true : false;
        } else if (userChoice === "paper") {
            //Computer choice - rock or scissors;
            userWin = compChoice === "rock" ? true : false;
        } else {
            //Computer choice - rock or paper;
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click", () => {
        let userChoice = choice.id;
        playGame(userChoice);
        // console.log("choice was clicked", userChoice);
    })
});

