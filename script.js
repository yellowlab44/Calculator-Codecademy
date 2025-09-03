// ===================================================================
// DO NOT MODIFY THE CODE BELOW - Call or reference them in your code as needed
// ===================================================================

// Create updateDisplay, setDisplay, and getDisplay functions to interact with the display
function updateDisplay(value) {
  const display = document.getElementById("display");
  display.value = String(parseFloat(value));
}

function setDisplay(value) {
  const display = document.getElementById("display");
  display.value = String(value);
}

function getDisplay(value) {
  const display = document.getElementById("display");
  display.value = value;
}

//Set up display to show zero when starting
updateDisplay(0);

// ===================================================================
// DO NOT MODIFY THE CODE Above - Call or reference them in your code as needed
// ===================================================================

/**
 * Main input handler called from HTML buttons
 * This function receives ALL button clicks and routes them to the appropriate handler
 * @param {string} input - The input value from button clicks
 *
 * HINT: This function should:
 * 1. Check if input is a number (0-9) and handle number input
 * 2. Check if input is an operator (+, -, *, /) and handle operator input
 * 3. Check if input is a decimal point (.) and handle decimal input
 * 4. Check if input is equals (=) and execute the operation
 * 5. Check if input is clear (C) and reset the calculator
 * 6. Don't forget to call updateDisplay() at the end to refresh the screen!
 */

//Define the function handleInput(input) to handle all inputs - the value people enter
function handleInput(input) {
  console.log(`Button clicked: ${input}`);
  // This function is called every time a button is clicked ^
  // input is the value of the button (like "7", "+", "C", etc.)
  //console.log() prints which button was clicked — useful for debugging
  //Your code here: 

  // if input is clear
  if (input === 'C' || input === 'CE') {
    resetCalculator();   
  } 
  //if input is an operator
  else if (input === '+' || input === '-' || input === '*' || input === '/') {
    handleOperator(input);
  } 
  // if input is equals
  else if (input === '=') {
    executeOperation();
  } 
  // if input is a number
  else {
    handleNumber(input);
  }
   // if input is a decimal point
  if (input === '.') {
    handleDecimal();
  }

  // Always update display at the end!
  // is updateDisplay a built in function? Yes, it is defined above
  // So we call it here to refresh the screen with the current displayValue
  updateDisplay(displayValue);
}

// Your code here: Define any global variables needed for calculator state
let first = null;
let second = null;
let operator = null;
let awaiting = true;
let displayValue = "0";
// why do the variables get assigned to null and not 0?
  // Because null indicates that they are not yet set, while 0 is a valid number
// why do we define displayValue as a string? 
  // Because we want to handle multi-digit numbers and concatenation easily
// why is awaiting set to true initially?
  // Because we are waiting for the first number input

/**
 * Handles number input (0-9)
 * @param {string} number - The number that was clicked
 */
function handleNumber(number) { // number is the input, a string like "0", "1", ..., "9"

  // if we are awaiting a new number, replace displayValue
  // otherwise, append the number to the current displayValue
  // awaiting is true initially, when we just pressed an operator (+, -, /,..) or started fresh
  // so the next number should replace the display
  // if awaiting is false, we are in the middle of entering a number
  // so we append to the current displayValue

  // awaiting is true if we just pressed an operator and need to enter a new number
  // if true, follow {} logic
  if (awaiting) {
  displayValue = number //displays the new number that was clicked
  awaiting = false // now we are no longer awaiting, we are in the middle of entering a number, switch to false
  } else {
  displayValue = displayValue === "0" ? number : displayValue + number
  } 
  // if displayValue = "0" is True, replace it with the new number
  // if False (displayValue ≠ "0"), append the new number to the current displayValue (5+3 = 53)
  updateDisplay(displayValue)

}

/**
 * Handles decimal point input
 */
function handleDecimal() {

 // not one on the calc at current

}

/**
 * Handles operator input (+, -, *, /)
 * @param {string} nextOperator - The operator that was clicked
 */
function handleOperator(nextOperator) {
  first = parseFloat(displayValue); // store the current display value as the first operand (so if 5 is already inside display, first = 5)
  operator = nextOperator; // store the operator that was clicked (+, -, *, /)
  awaiting = true; // set awaiting to true to indicate we are waiting for the next number input
  displayValue = "0"; // reset displayValue to "0" for the next number input, after the old displayValue was assigned to first
  updateDisplay(displayValue);
}

/**
 * Executes the calculation when = is pressed
 */
function executeOperation() {
  if (operator === null) 
    return; // nothing to do if no operator

  second = parseFloat(displayValue);
  let result = null;

  if (operator === '+') {
    result = first + second;
  } 
  else if (operator === '-') {
    result = first - second;
  } 
  else if (operator === '*') {
    result = first * second;
  } 
  else if (operator === '/') {
    if (second === 0) {
      result = 'Error';
    } else {
      result = first / second;
    }
  }

  displayValue = String(result);
  updateDisplay(displayValue);

  // Prepare for next calculation
  first = result === "Error" ? null : result;
  operator = null;
  awaiting = true;
}

/**
 * Resets the calculator (C button)
 */
function resetCalculator() {
  
  first = null;
  second = null;
  operator = null;
  awaiting = false;
  displayValue = "0";

  updateDisplay(displayValue)
}
