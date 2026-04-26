

let cost;
let perKgRateUS = 4;
let perKgRateOther = 6;

const calculateUS = function(weight){
     if (weight <= 1) {
       cost = 10 + weight * perKgRateUS;
     } else if (weight <= 5) {
       cost = 20 + weight * perKgRateUS;
     } else {
       cost = 30 + weight * perKgRateUS;
     };

     return cost;
}

const calculateOther = function (weight){
    if (weight <= 1) {
      cost = 25 + weight * perKgRateOther;
    } else if (weight <= 5) {
      cost = 40 + weight * perKgRateOther;
    } else {
      cost = 60 + weight * perKgRateOther;
    }

    return cost;
}


document.getElementById('calculateBtn').addEventListener('click' ,function(){
    const zone = prompt("Enter destination zone (US, IN,AU, etc):");
    const weight = parseInt(prompt("Enter package weight in kg:"));

    if (zone === "US") {
      calculateUS(weight);
    } else {
      calculateOther(weight); /* weight is the value we get from the user */
    }

    document.getElementById("output").textContent =
      `${zone} Shipping cost: $${cost}`;
}  )

/* IMPORTANT RULE
ARUGUMENTS:- can be variable that contain value */