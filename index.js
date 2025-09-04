// Grabbing the elements
const buttons = document.querySelectorAll (".choices button")
const result = document.getElementById("result")
const choices = ["rock", "paper", "scissors"]
const player = document.getElementById("player")
const computer = document.getElementById("computer")



//Function for the click of each button
buttons.forEach(button => {
    button.onclick = function () {
      const playerChoice = button.value;
      const computerChoice = choices[Math.floor(Math.random() * choices.length)];
      console.log("Player:", playerChoice, "Computer:", computerChoice);



       // outcome logic, template literals used instead of concatenating. 
    let outcome = "";
    if (playerChoice === computerChoice) {
      outcome = "It's a draw!";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
      ) {
        outcome = `You win! ${playerChoice} beats ${computerChoice}`;
      } else {
        outcome = `You lose! ${computerChoice} beats ${playerChoice}`;
      }
  
  
      player.textContent = `Player chose: ${playerChoice}`;
      computer.textContent = `Computer chose: ${computerChoice}`;
      result.textContent = outcome;
    };
  });



