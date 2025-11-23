// Global Execution Context
let age = 20;  // global variable

function displayAge() {
  console.log("displayAge:", age);
}

function changeAge() {
  age = 25;  // updating global variable inside a function
  console.log("changeAge:", age);
}

// Calling the functions
displayAge();   // Reads global variable
changeAge();    // Updates global variable
displayAge();   // Shows updated value
