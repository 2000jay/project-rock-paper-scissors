// the game involves 2 players, a computer and a user
// Acomputer randomly returns rock paper and sciccors as its choices
function getComputerChoice(){
const randomNumber = Math.floor(Math.random()*3);


 if(randomNumber===0){
    return "Rock"
 } else if(randomNumber ===1){
    return "Paper"
 } else{
    return "Scissors"
 }
}
//  now, we ask the user to select one of the options 
function getHumanChoice (){
    human= prompt("Enter one option: Rock OR Paper OR Scissors: ");
    return human;
}

//  we want to track scores later
let humanScore = 0

let computerScore = 0

//  now we want to play  the game using inputs from user and computer, we create a function with
// two parameters representing the choices, defines what is considered a win , lose and a draw.
// we also have to count the scores both for computer and human player
function playRound(humanChoice, computerChoice){
if(
humanChoice === "Rock" && computerChoice === "Scissors" ||
humanChoice === "Paper" && computerChoice === "Rock" ||
humanChoice === "Scissors" && computerChoice === "Paper"
){
   humanScore++;
  return "You Win " + humanChoice + " beats " +computerChoice; 
} else if (humanChoice === computerChoice){
    return "You Draw " + humanChoice + " is same as " +computerChoice; 
 
} else {
   computerScore++;
   return "You lose " + computerChoice + " beats " + humanChoice;
}

}
const humanSelected =getHumanChoice()

const computerSelected = getComputerChoice()
// now we play the game 5 times, and check the overall winner
function playGame(){
console.log(playRound(getHumanChoice(), getComputerChoice()));
console.log(playRound(getHumanChoice(), getComputerChoice()));
console.log(playRound(getHumanChoice(), getComputerChoice()));
console.log(playRound(getHumanChoice(), getComputerChoice()));
console.log(playRound(getHumanChoice(), getComputerChoice()));

console.log("Human: " + humanScore)
console.log("Computer: " + computerScore)

if (humanScore > computerScore){
   console.log ("You Win")
} else if (humanScore = computerScore){
   console.log("You Draw")
} else {
   console.log("You Lose")
}

}


playGame()
