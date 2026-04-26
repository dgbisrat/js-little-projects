let weight = parseFloat(prompt('Enter your weight in kg'));
let height = (parseFloat(prompt('Enter your height in cm'))) / 100;
let gender = prompt('Enter your gender as M or F');
let bmiCategory;

let bmi = (weight / height ** 2).toFixed(2);

if(bmi < 18.5){
    bmiCategory = 'Underweight'
} else if(bmi >= 18.5 && bmi < 25){
    bmiCategory = 'Healthy'
} else if(bmi >= 25 && bmi < 30){
    bmiCategory = 'OverWeight';
} else{
    bmiCategory = 'Obese'
}

// Output

let message =
  gender === "M"
    ? `Hey bro, You body mass index is ${bmi} and your bmi category is ${bmiCategory}`
    : `Hey broette, You body mass index is ${bmi} and your bmi category is ${bmiCategory}`;

console.log(message);