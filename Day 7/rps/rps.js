/**
 * The Rock 🪨, Paper 🧻, or Scissors ✂️ Game
 * This game will be played between the computer and human. Once Human will select Rock, Paper, or Scissors and in the next turn the computer will select Rock, Paper, or Scissors.
 * The Winner will be selected based on these rules:
 * - Rock can Break Scissors => Rock Wins
 * - Paper can wrap Rock => paper Wins
 * - Scissors can cut Paper => Scissors Wins
 * Ask the input from user and randomly select a computer selection to continue the game.
 */

// Assumptions:
// 1. We have to prompt the user to get their inputs.
// 2. The Computer's selection will be random.
// 3. We have to compare user and computer's choice
// 4. We need to announce the winner.
// 5. After the Winner announcement, we may want to ask the user to play again or quit from the game.



function rockPaperSizerGame()
{
    const userChoicePrompt=prompt("Enter your input")
    const userChoice=userChoicePrompt.toLowerCase();

    let computerChoice;
    const randomNumber=Math.floor(Math.random()*3)+1;

    switch(randomNumber)
    {
        case 1:
            computerChoice="rock";
            break;

        case 2:
            computerChoice="paper";
            break;

        case 3:
            computerChoice="sizer";
            break;
        default:
        computerChoice = "rock"; 

    }

    console.log("User Choose",userChoice);
     console.log("Computer  Choose",computerChoice);

    if(
        (userChoice==="rock" && computerChoice==="sizer") ||
        (userChoice==="paper" && computerChoice==="rock") ||
        (userChoice==="sizer" && computerChoice==="paper") 
    )
    {
        console.log("User Win the game")
    }

    else if (userChoice===computerChoice)
    {
        console.log("Both choose same , so its a tie")
    }
    else if (
        (computerChoice==="rock" && computerChoice==="sizer") ||
        (computerChoice==="paper" && computerChoice==="rock") ||
        (computerChoice==="sizer" && computerChoice==="paper") 
    )
    {
        console.log("Computer wins the gane");
    }
    else{
        console.log("Invalid Imput , please try again later")
    }

    const playAgainPrompt=prompt("Please ensure if you want to play again");
    const playAgain=playAgainPrompt?playAgainPrompt.toLowerCase():"no";
    if(playAgain==="yes")
    {
        rockPaperSizerGame();
    }
    else{
        console.log("Thank You, Visit Again");
    }
}
rockPaperSizerGame();