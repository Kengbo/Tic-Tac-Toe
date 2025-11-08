// get the elements needed from the html or use the console
// create 2 players
// create the 3 options for each players to choose from
// create the method for the human player to choose his option
// generate a random code for each option
// compare the option choice of both players
// count each game round
// declare the winner based on the options chosen according to the rules of the game

// const getChoice = (humanChoice, computerChoice)=>{
            
// }

let getHumanChoice = ()=> { return prompt('Type in your Choice, Rock, Paper or Scissors').toLowerCase();}

let  getComputerChoice = ()=>{
   let number = Math.floor(Math.random() * 3);
   let choice = '';
   if(number === 0 )return 'rock';
   else if(number === 1)return 'paper';
   else return 'Scissors';
}

let humanScore = 0;
let computerScore = 0;
let round = 1;

const playRound = (humanChoice, computerChoice)=>{
    if (humanChoice === computerChoice){
        console.log('its a Tie');
    }
        else if(
            (humanChoice ==='rock' && computerChoice === 'scissors' ) ||
            (humanChoice == 'paper' && computerChoice == 'scissors') ||
            (humanChoice == 'scissors' && computerChoice == 'paper')
        ){
            console.log(`You win!`);
            humanScore++;
        }
        else {

            console.log('Computer wins');
            computerScore++;
        }
        console.log(`You chose: ${humanChoice} while the computer chose:${computerChoice}`)
        console.log(`Scores: You: ${humanScore}, Computer: ${computerScore} `)
}
function playGame() {
  if (round > 3) {
    console.log('--- Game Over ---');
    console.log(`Final Scores → You: ${humanScore}, Computer: ${computerScore}`);
    if (humanScore > computerScore) console.log('You win the game!');
    else if (computerScore > humanScore) console.log('Computer wins the game!');
    else console.log('It’s a tie game!');
    return;
  }
  console.log(round);
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
round++;
playGame()
}
playGame();
