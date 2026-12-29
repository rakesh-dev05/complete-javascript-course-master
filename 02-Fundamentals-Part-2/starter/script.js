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


///////////////////////////////////////
// Arrow Function #lec - 36
const calcAge3 = birthYear => 2037 - birthYear;
const age3 = calcAge3(1991);
console.log(age3);

// # arrow function is a shorter way to write a function expression. It is also called a fat arrow function. It does not have its own 'this' keyword, so it cannot be used as a constructor function.

// # No need to write the return keyword and the curly braces{} if the function has only one line of code. The value of the expression will be returned automatically. implicitly returned value. no need explictly write return keyword.

// # If the function has more than one line of code, then we need to use the curly braces and the return keyword.


// more than one line of code
const yearsUntilRetirement = (birthYear) => {
    const age = 2037 - birthYear;
    const retirement = 65 - age;
    return retirement;
}
console.log(yearsUntilRetirement(1991));

// More than one parameter && more than one line of code
const yearsUntilRetirement1 = (birthYear, firstName) => {
    const age = 2037 - birthYear;
    const retirement = 65 - age;
    // return retirement;
    return `${firstName} retires in ${retirement} years `;
}
console.log(yearsUntilRetirement1(1991, 'Rakesh'));
console.log(yearsUntilRetirement1(1980, 'Rajan'));


///////////////////////////////////////
// # Introduction to Arrays  #lec - 40
const friend1 = 'Michael';
const friend2 = 'Stevan';
const friend3 = 'Peter';

const friends = ['Rajan', 'Manisha', 'Komal', 'Parveen']; // Basic way to create an array
console.log(friends);


// another way of creating an array 
// array can hold values of different data types
const years = new Array(1991, 1984, 2008, 2026);
console.log(years);

console.log(friends[0]); // accessing the first element of the array
console.log(friends[2]); // accessing the third element of the array

console.log(friends.length); // length of the array
console.log(friends[friends.length - 1]); // accessing the last element of the array    

friends[2] = 'Komal'; // changing the value of the third element of the array
console.log(friends); // printing the array after changing the value of the third element

//friends = ['Bob','Alice'];  // # we cannot reassign the array to a new array because it is a constant variable. However, we can change the values of the elements of the array.

// # we can store different data types in an array. For example, we can store a string, a number, a boolean, and an object in an array.
const firstName = 'Rakesh';
const rakesh = [firstName, 'Kumar', 2037 - 1999, 'Developer', friends];
console.log(rakesh);
console.log(rakesh.length);

// # we can access the elements of the array using the index of the element. The index starts from 0. So, the first element has an index of 0, the second element has an index of 1, and so on.

// # primitive data are imutable, which means that they cannot be changed. However,  Non primitive are mutable like objects and arrays are mutable, which means that they can be changed.

// Exercise 
const calcAge = function (birthYear) { // function expression
    return 2037 - birthYear;
}

// # we can store the return value of the function in a variable and then use it later on in the code.

const years1 = [1990, 1967, 2002, 2010, 2018]; // array of birth years
const age4 = calcAge(years1[0]);
const age5 = calcAge(years1[1]);
const age6 = calcAge(years1[years1.length - 1]); // accessing the last element of the array using the length property of the array
console.log(age4, age5, age6);

const ages = [calcAge(years1[0]), calcAge(years1[1]), calcAge(years1[years1.length - 1])]; // storing the return values of the function in an array
console.log(ages);

const ages1 = calcAge(years1[0], [1], [3]); // # we can pass multiple arguments to the function, but only the first argument will be used in the function. The rest of the arguments will be ignored.

console.log(ages1); // # we can pass multiple arguments to the function, but only the first argument will be used in the function. The rest of the arguments will be ignored.