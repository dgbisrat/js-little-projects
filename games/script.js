const randomNumber = Math.floor(Math.random() * 100) + 1;
let maxGuess = 5;
let guess = 0;

while (guess < maxGuess) {
  let askUser = Number(prompt("Guess a number between 1 and 100 "));

  if (askUser < 0 || askUser > 100 || isNaN(askUser)) {
    console.log("Please enter a valid number between 1 and 100 ");
    continue;
  }

  guess++;

  if (askUser === randomNumber && guess <= maxGuess) {
    console.log("Correct! You guess the right no!");
    break;
  }
  if (askUser < randomNumber) {
    console.log("Too low! guess higher number!");
    guess++;
  }
  if (askUser > randomNumber) {
    console.log("Too high! guess lower number!");
    guess++;
  }
}
if (guess > maxGuess) {
  console.log("You failed! the number was", randomNumber);
}

