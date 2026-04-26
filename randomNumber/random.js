let randomNumber = Math.round(Math.random() * 20);
let attempts = 0;
let maxAttempts = 6;

console.log("Welcome to Guessing Game!");
console.log("I am thinking between 0 - 20");
console.log(`You have ${maxAttempts} attempts`);

while (attempts < maxAttempts) {
  let guess = Number(
    prompt(`${attempts + 1}  / ${maxAttempts} Enter your guess:`),
  );

  attempts++;

  if (guess === randomNumber) {
    console.log("Correct!");
    break;
  } else if (guess < randomNumber && guess > 0) {
    console.log("Too low, guess higher number");
  } else if (guess > randomNumber && guess <= 20) {
    console.log("Too high, guess lower number");
  } else {
    console.log("Please attempt a valid attempt");
    attempts--;
  }

  if (attempts === 3) {
    if (randomNumber % 2 === 0) {
      console.log("The number is Even");
    } else {
      console.log("The number is Odd");
    }
  }

  if (attempts >= maxAttempts) {
    console.log("Game over!, the number was", randomNumber);
  }
}
