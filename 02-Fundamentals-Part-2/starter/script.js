// Lecture 33 Activating Strict Mode
'use strict';

/*
let hasDriversLicense = false;
const passTest = true;

if (passTest) hasDriverLicense = true; // Typo! Missing 's'
if (hasDriversLicense) console.log('I can drive 😃 ');
*/


//////////////////////////////////////////////////
// Lecture 34  -- Funtions
// syntax:
/* function => name of the function() {
    ---------------------      function body / lines of codes
    -----------------
    ----------
}
function name(); - for calling or executing

*/

// for example
/*
function logger() {
    console.log('My name is Rakesh');
}
// Calling , running, invoking, executing function
logger();
logger();
logger();

function fruitProcessor(apples, oranges) {
    // console.log(apples, oranges);
    const juice = `Juice with ${apples} apples and ${oranges} oranges`;
    return juice;
}
fruitProcessor(5, 0);
const appleJuice = fruitProcessor(5, 0);
console.log(appleJuice);
//console.log(fruitProcessor(5, 0)); // directly log without saving it

const appleOrangeJuice = fruitProcessor(4, 2);
console.log(appleOrangeJuice);
*/


//////////////////////////////////////////////////
// Lecture 35 -- Functions Declarartions Vs Function Expreesion
/*
function calcAge(birthYear) {
    const age = 2037 - birthYear;
    return age;
}
const age = calcAge(1999);

console.log(age);


// Function Declaration
function calcAge1(birthYear) {   // updated version of function calAge
    return 2037 - birthYear;
}
const age1 = calcAge1(2000);
console.log(age1);


// Function Expression
const calcAge2 = function (birthYear) { // funnction without a name is called Anonymous function
    return 2037 - birthYear;
    // expression produce value and value store in calAge2 so calAge2 is here a function
}
const age2 = calcAge2(2001)
console.log(age1, age2);
*/


//////////////////////////////////////////////////
// Lecture 36  -- Arrow Functions
/*
// Function Expression
const calcAge2 = function (birthYear) {
    return 2037 - birthYear;
}

// Arrow Function  // syntax   birthYear => 2037 - birthYear;
const calAge3 = birthYear => 2037 - birthYear;
const age3 = calAge3(2002);
console.log(age3);


// const yearsUntilRetirement = birthYear => {
//     const age = 2037 - birthYear;
//     const retirement = 60 - age;
//     return retirement;
// }
// console.log(yearsUntilRetirement(2003));


const yearsUntilRetirement = (birthYear, firstName) => {
    const age = 2037 - birthYear;
    const retirement = 60 - age;
    //     return retirement;
    return `${firstName} retires in ${retirement} years`;
}
console.log(yearsUntilRetirement(2003, 'Rakesh'));
console.log(yearsUntilRetirement(2000, 'Sarah'));
*/


//////////////////////////////////////////////////
// Lecture 37 -- Function Calling Other Functions
/*
function cutFruitPieces(fruit) {
    return fruit * 4;
}

function fruitProcessor(apples, oranges) {

    const applePieces = cutFruitPieces(apples);
    const orangePieces = cutFruitPieces(oranges);

    const juice = `Juice with ${applePieces} Pieces of apple and ${orangePieces} Pieces of orange`;
    return juice;
}
const appleOrangeJuice = fruitProcessor(2, 3);

console.log(appleOrangeJuice);
*/


//////////////////////////////////////////////////
// Lecture 38  -- Revewing Functions:

// const calAge = function (birthYear) {
//     return 2037 - birthYear;
// }

// const yearsUntilRetirement = (birthYear, firstName) => {
//     const age = calAge(birthYear);
//     const retirement = 60 - age;
//     if (retirement > 0) {
//         console.log(`${firstName} retires in ${retirement} years`);
//         return retirement;

//     } else {
//         console.log(`${firstName} has already retired 🥳🎉`);
//         return -1;
//     }
// }

// console.log(yearsUntilRetirement(1980, 'Rakesh'));
// console.log(yearsUntilRetirement(1970, 'Sarah'));


