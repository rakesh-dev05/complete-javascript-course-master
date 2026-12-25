// Variable & Datatypes

// Print your Name , age and favourite Quote

/*const firstName = "Rakesh";
const age = 26;
const favouriteQuote = "I am a Backend Developer";

console.log(firstName);
console.log(age);
console.log(favouriteQuote);*/


// Swap two numbers using a third varialbe
// let a = 5;
// let b = 10;

// c = a;
// a = b;
// b = c;


// console.log(`value of a ${a}
//              value of b ${b}`);



// Swap two numbers without using a third varialbe

let a = 5;
let b = 10;

// a = a + b; // 15
// b = a - b // 5
// a = a - b; // 10;

// console.log(a, b)


//  Using Multiplication & divison  (only work if number are non zero )

// a = a * b;
// b = a / b;
// a = a / b;


// console.log(`
//     value of a ${a}
//     value of b ${b}`);


// using XOR Bitwise Operator

// a = a ^ b;
// b = a ^ b;
// a = a ^ b;

// console.log(`
//     value of a ${a}
//     value of b ${b}`);


//Using One-Line Airthematic

b = a + b - (a = b);
console.log(`
    value of a ${a}
    value of b ${b}`);

//--------------------------------------------------------//

// calculate the area and perimeter of rectangle 
const length = 5;
const width = 7;

const area = length * width;
console.log(area);

const perimeter = 2 * (length + width);
console.log(perimeter);

// convert temperature from Celsius to Fahrenheit
const celsiusTemperature = 25;

const calculateTemperature = (celsiusTemperature * 1.8) + 32;
console.log(calculateTemperature, '°F');


// convert temperature from Fahrenheit to Celsius
const fahrenheitTemperature = 77;

const fahrenheitToCelsius = (fahrenheitTemperature - 32) / 1.8;
console.log(fahrenheitToCelsius);


//Solution: 1
//object creation syntax
const student = {
    name: 'Rakesh',
    phoneNumber: 8872086230,
    marks: 100
}
console.log(student);

// Solutin: 2
const firstName = '6';
const addition = firstName + 5
console.log(addition);

// Solutin: 3
console.log(typeof firstName);
console.log(typeof addition);


// Solutin: 4
const item1 = {
    name: 'Led Bulb',
    price: 150
}
console.log(item1);
// Yes, we can change the properites of object but not change or modified the const variable and its value


// Solutin: 5
const item = {
    name: 'Led Bulb',
    price: 150,
    BeeRating: 3
}
console.log(item);


// Solutin: 6
const word1 = 'Beautiful';
let meaning1 = 'Pleasing look at';

const word2 = 'Brave';
let meaning2 = 'Ready to face danager or difficulty';

const word3 = 'Honest';
let meaning3 = 'Always telling the truth';

const word4 = 'Intellegent';
let meaning4 = 'Having a good ability to learn and understand';

const word5 = 'Success';
let meaning5 = 'Acheving a desired goal';

console.log(word1 + " : " + meaning1);
console.log(word2 + " : " + meaning2);
console.log(word3 + " : " + meaning3);
console.log(word4 + " : " + meaning4);
console.log(word5 + " : " + meaning5);


///////////////////////////////////////////////////////////////////
// Expressions & Condtionls

// Q:1 Use logical operator to find wheather the age of a person lies between 10 and 20?
let personAge = 15;
console.log(personAge <= 10 ? 'person lies on under age 10' : 'person lies on age 20 ');

// Q:2 Demonstarte the use of switch case statements in javascript


// Q:3 Write a JavaScript program to find wheather a number is Divisble by 2 and 3
const checkNum = 12;
console.log(checkNum % 2 === 0 && checkNum % 3 === 0 ? 'Number is divisble by 2 and 3' : "Not Divisble by 2 and 3");


// Q:4 Write a JavaScript program to find wheather a number is Divisble by either 2 or 3
const checkNumber = 4;

if (checkNumber % 2 === 0) {
    console.log('Number is Divisble by 2');
} else if (checkNumber % 3 === 0) {
    console.log('Number is Divisble by 3');
} else {
    console.log('Number is not Divisble by 2 and 3');
}


// Q:5 Print "You can Drive" or "You Cannot Drive" based on age being greater than 18 using ternary Opertor
const age = 15;
console.log(age >= 18 ? 'You can drive' : 'You cannot drive');


// Q:6 check if a number is odd or even
const checkOddEven = 2;
const result = checkOddEven % 2 === 0 ? "Even" : "Odd"
console.log(result);


// Q7: Find the largest of three numbers
let x = 5;
let y = 7;
let z = 9;

if (x > y && x > z) {
    console.log(x, 'is the largest number');
} else if (y > z && y > x) {
    console.log(y, 'is the largest numebr');
} else {
    console.log(z, "is the largest number");
}

// through tenary operator
const largest =
    (x > y)
        ? (x > z ? x : z)
        : (y > z ? y : z);

console.log(largest);



// Q8: check if a year is a leap year
let leapYear = 2100;

if (leapYear % 400 === 0) {
    console.log('Leap Year');
} else if (leapYear % 100 === 0) {
    console.log('not a leap year');
} else if (leapYear % 4 === 0) {
    console.log('Leap Year');
}


// Q9: grade calculator: Take marks in 5 subjects and print grade (A,B,CD, F) based on percentage. (A: 90-100, B: 80-89, C: 70-79, D: 60-69, F: <60) 

const marks1 = Number(prompt("Enter marks for subject 1 "));
const marks2 = Number(prompt("Enter marks for subject 2 "));
const marks3 = Number(prompt("Enter marks for subject 3 "));
const marks4 = Number(prompt("Enter marks for subject 4 "));
const marks5 = Number(prompt("Enter marks for subject 5 "));
let grade;

// log the marks 
console.log(`Enter marks for subject 1: ${marks1}`);
console.log(`Enter marks for subject 2: ${marks2}`);
console.log(`Enter marks for subject 3: ${marks3}`);
console.log(`Enter marks for subject 4: ${marks4}`);
console.log(`Enter marks for subject 5: ${marks5}`);

// calculate total marks
const totalMarks = marks1 + marks2 + marks3 + marks4 + marks5;

// calculate percentage 
const percentage = totalMarks / 5;

//  garde calculation
if (percentage >= 90) {
    grade = "A";
} else if (percentage >= 80) {
    grade = "B";
} else if (percentage >= 70) {
    grade = "C";
} else if (percentage >= 60) {
    grade = "D";
} else {
    grade = "F";
}

//  get the berif summary of the marks and grade
console.log(`Toatal Marks: ${totalMarks}`);
console.log(`Percentage: ${percentage}%`);
console.log(`Grade: ${grade}`);

// Q10: ATM Simulation (Withdrwal,balance, check, deposit) continue prompting the user until they choose to exit & start with initial balance of 1000. 
let balance = 1000; // Initial balance

let action = prompt(`
Welcome to the ATM! Please choose an action: 
1. Check Balance
2. Deposit
3. Withdrwal
4. Exit`);

switch (action) {
    case '1':
        console.log(`Your current balance is: ₹${balance}`);
        break;

    case '2':
        let despositeAmount = Number(prompt("Enter the amount to deposite:"));
        if (despositeAmount > 0) {
            balance += despositeAmount;
            console.log(`Sucessfully deposited ₹${despositeAmount}. New balance is: ₹${balance}`);
        } else {
            console.log('Invalid deposite amount');
        }
        break;

    case '3':
        let withdrawAmount = Number(prompt("Enter the amount to withdraw:"));
        if (withdrawAmount > 0 && withdrawAmount <= balance) {
            balance -= withdrawAmount;
            console.log(`Sucessfully withdraw ₹${withdrawAmount}. Remaining balance is: ₹${balance}`);
        } else {
            console.log("Invalid withdrawal amount or insufficient funds");
        }
        break;

    case 4:
        console.log("Thank you for using the ATM. Goodbye!");
        break;

    default:
        console.log("Invalid action. Please try again.");
}

