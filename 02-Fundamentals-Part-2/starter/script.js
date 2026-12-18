// Strict #Activating Strict Mode #lec - 33
'use strict';

let hasDriversLicense = false;
const passTest = true;

if (passTest) hasDriversLicense = true;
if (hasDriversLicense) console.log('I can drive :D');

// const interface = 'Audio'; // reserved word in strict mode
// console.log(interface); 

// const private = 56; // reserved word in strict mode
// console.log("private");
//////////////////////////////////////////////////////////////
////////////////////////////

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
