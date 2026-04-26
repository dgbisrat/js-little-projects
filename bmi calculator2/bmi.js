let heightInInches = 70;
let weightInPounds = 150;

const Inch_to_cm = 2.54;
const Pound_to_kg = 1/2.2046;

let heightInCm = heightInInches * Inch_to_cm;
let weightInKg = weightInPounds * Pound_to_kg;


let heightInMeters = heightInCm/100;

let bmi = weightInKg / (heightInMeters **2);

console.log('height in centimeters', heightInCm);
console.log('Weight in kilogram', weightInKg);
console.log('bmi', bmi)