console.log('\n SHOPPING SYSYTEM');

let itemPrice = 20.95;
let quantity = parseInt(prompt('How many items (1-10)'));
let discount = 0;

if(quantity >= 5 && quantity <= 10){
    discount = 10;
} else if (quantity > 10){
    discount = 15;
}

total = ((itemPrice * quantity) * (1 - discount /100)).toFixed(2);

console.log(total);