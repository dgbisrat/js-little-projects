function dailyChallenge(){
  let password = prompt("Enter a password to check strength: ");
  let hasMinLength = password.length >= 8;
  let hasNumber = /\d/.test(password);
  let hasUpperCase = /[A-Z]/.test(password);

  console.log("\n PASSWORD STRENGTH CHECK");
  console.log("Minimum 8 characters: " + hasMinLength);
  console.log("Contains number: " + hasNumber);
  console.log("Contains uppercase: " + hasUpperCase);

  let isStrongPassword = hasMinLength && hasNumber && hasUpperCase;
  console.log("Strong password: " + isStrongPassword);
};
dailyChallenge();