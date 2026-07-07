/**
 * Let us play a number guessing game.
 * You will ask user for a number between 1 to 10. Once user will enter a number, you will tell user if the entered number is lower or higher. With this information, user will change the number and finally guess the right number. You also need to show the number of attempts made by users to rach to this right guess.
 */

// max number
// min number

// secret number is a random number between the min and max

// get the prommpt from the user as a guess

// Create a variable to store the number of attempts

// Write the logic to check if the guess and the secret number are same. If not continue a loop to ask again.
 
// Inside loop check if the guess is less than the secret or greater than, accordingly tell if the guess it low or high

// Give the option to play again

  
let max=10;
let min=1;

function secretNumberGame()
{
  const secretNumber=Math.floor(Math.random()*max)+1;
  let attempts=0;
  let guess =null;
while(guess!=secretNumber)
{

    const guessPrompt=prompt("Enter a number 1 to 10")
    guess=parseInt(guessPrompt);

    if(isNaN(guess) || guess<min || guess>max)
    {
        console.log("Invalid Input please enter again");
        continue;
    }

    attempts++;

    if(secretNumber>guess)
    {
        console.log("Too big")
    }
    else if(secretNumber<guess)
    {
        console.log("Too Small");
    }
    else{
        console.log(`Match the number in ${attempts} attempts `)
        break;
    }

}

const playAgainPrompt=prompt("Please ensure if you want to play again");
    const playAgain=playAgainPrompt?playAgainPrompt.toLowerCase():"no";
    if(playAgain==="yes")
    {
        secretNumberGame();
    }
    else{
        console.log("Thank You, Visit Again");
    }


}

secretNumberGame()