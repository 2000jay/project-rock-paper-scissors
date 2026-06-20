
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

function getHumanChoice (){
    human= prompt("Enter one option: Rock OR Paper OR Scissors: ");
    return human;
}


let humanScore = 0

let computerScore = 0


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
