console.log("Login System");
const CorrectUserName = "dgbisrat@gmail.com";
const CorrectemailPassword = "1234";

let userName = prompt("Enter your email: ");
let emailPassword = prompt("Enter your email password: ");

let isValidLogin =
  userName === CorrectUserName && emailPassword === CorrectemailPassword;

console.log("Login Successful " + isValidLogin);


/* console.log("\n=== LOGIN SYSTEM ===");
const correctUsername = "admin";
const correctPassword = "1234";

let inputUsername = prompt("Enter username:");
let inputPassword = prompt("Enter password:");

// Using comparison AND logical operators
let isValidLogin =
  inputUsername === correctUsername && inputPassword === correctPassword;
console.log("Login successful: " + isValidLogin); */