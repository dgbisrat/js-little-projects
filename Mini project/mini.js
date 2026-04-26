function dailyChallenge(){
    console.log('Daily Coding Challenge');

    let dice1  = Math.floor(Math.random() * 6) + 1;
    let dice2 = Math.floor(Math.random() * 6) + 1;
    let diceSum = dice1 + dice2;

    console.log(`Dice roll: ${dice1} + ${dice2} = ${diceSum}`)

    if(diceSum === 7 || diceSum === 11){
        console.log('Lucky roll!')
    } else if(dice1 === dice2){
        console.log('Doubles!');
    }
}
dailyChallenge();