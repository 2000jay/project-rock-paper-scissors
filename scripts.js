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

// Scores
let humanScore = 0;
let computerScore = 0;

// Choices
const choices = ["Rock", "Paper", "Scissors"];

// Create buttons
choices.forEach(choice => {
    const button = document.createElement("button");
    button.textContent = choice;
    document.body.append(button);
});

// Create results area
const resultsDiv = document.createElement("div");
document.body.append(resultsDiv);

// Event delegation
document.body.addEventListener("click", (event) => {
    // Ignore clicks that aren't buttons
    if (event.target.tagName !== "BUTTON") return;
      if (event.target.id === "reset") return;

    // Stop the game if someone already won
    if (humanScore === 5 || computerScore === 5) return;

    const humanChoice = event.target.textContent;
    const computerChoice = getComputerChoice();

    const result = playRound(humanChoice, computerChoice);

    // Display results
    resultsDiv.innerHTML = `
        <p>${result}</p>
        <p><strong>Player:</strong> ${humanScore} |
        <strong>Computer:</strong> ${computerScore}</p>
    `;

    // Check for winner
    if (humanScore === 5) {
        resultsDiv.innerHTML += `<h2>You won the game!</h2>`;
    } else if (computerScore === 5) {
        resultsDiv.innerHTML += `<h2>Computer wins the game!</h2>`;
    }

});
   


    const reset = document.createElement('button');
    reset.textContent = 'Reset'
    reset.id = "reset";

    document.body.append(reset);

    reset.addEventListener('click', ()=>{
      humanScore = 0
      computerScore = 0
      resultsDiv.textContent = 'Select to play again'
    })



