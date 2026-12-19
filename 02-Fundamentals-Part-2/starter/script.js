'use strict';

///////////////////////////////////////
// Strict #Activating Strict Mode #lec - 33

let hasDriversLicense = false;
const passTest = true;

if (passTest) hasDriversLicense = true;
if (hasDriversLicense) console.log('I can drive :D');

// const interface = 'Audio'; // reserved word in strict mode
// console.log(interface); 

// const private = 56; // reserved word in strict mode
// console.log("private");


///////////////////////////////////////
// # Functions #lec - 34
function logger() {
    console.log('My name is Rakesh');
}

// calling || running || invoking function  ||# all means same thing 
logger();
logger();
logger();

function fruitProcessor(apples, oranges) {
    console.log(apples, oranges);
    const juice = `Juice with ${apples} apples and ${oranges} oranges.`;
    return juice;
}

const appleJuice = fruitProcessor(5, 3);
console.log(appleJuice);
// return stops the function and sends a value back to wherever the function was called. However, if you use return by itself without specifying anything, it still gives back a default value: undefined.

// # Here we store the value returned by the function in a variable and then we can use it later on in the code.

console.log(fruitProcessor(5, 3)); // # method to check the return value of the function without storing it in a variable.

const orangeJuice = fruitProcessor(2, 4);
console.log(orangeJuice);


///////////////////////////////////////
// Function Declaration vs. Expressions #lec - 35

// Function Declartion
function calcAge1(birthYear) {
    return 2037 - birthYear;
    // # we don't need to store the return value of the function in a variable, we can just call the function and it will return the value.
}
const age1 = calcAge1(1991);
console.log(age1);

// # function declaration is hoisted, which means that it can be called before it is defined in the code. This is because the function declaration is moved to the top of the code during the compilation phase.


// Function Expression
const calcAge2 = function (birthYear) {  // this is callled an anonymous function because it does not have a name.
    return 2037 - birthYear;
}
const age2 = calcAge2(1991);
console.log(age2);