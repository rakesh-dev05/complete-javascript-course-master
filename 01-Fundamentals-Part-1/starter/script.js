/*console.log('rk');
console.log(20);

let firstName = "Manisha";
console.log(firstName);
console.log(firstName);
console.log(firstName);
console.log(firstName);

let  = 'rk'
console.log(2);
//let rakesh_kumar ='JS'

let $rakesh_kumar ='JS'
let _rakesh_kumar ='JS'
let name = "yadav Ji"


// illegal varaiable name
// let rakesh&kumar ='JS'
// let 3years =3;
// let new = 23;

let PI = 3.1415

*/

// lecture 11
// let javascriptIsFun = true;
// console.log(javascriptIsFun);
// console.log(typeof true);
// console.log(typeof 23);
// console.log(typeof 'Jonas');

// javascriptIsFun = "YES!";
// console.log(javascriptIsFun);

// let year;
// console.log(year);
// console.log(typeof year);

// year = 1991;
// console.log(typeof year);

// console.log(typeof null);


/*// Lecture 13
//Mathemtial operators or Airthmetic operators
const now = 2037;
const ageJonas = now-1991;
const ageSarah = now-2018;

console.log(ageJonas, ageSarah);

console.log(ageJonas*2,ageJonas/10,2**3);
// 2**3 menas 2 to the power of 3 = 2*2*2


const firstName = 'Rakesh';
const lastName  = 'kumar';
//Concatenate these two string using plus(+)

console.log(firstName+lastName);

// what if want a space in fistName & lastName or between there? well that's not too hard.
console.log(firstName + ' ' + lastName);


// Assignment Operators
let x = 10+5;    //so in this line of code, we do actually have two operators. 1> Plus(+) 2> equal(=)
console.log(x);

// Now in this case , X will be assigned 15 because the plus operator is executed before the assignmnent operator konwn as here equal(=) ? that's based on a couple of rules about opertors that gonna leran in operator precedence lecture.

x+=10; // x= x+10;
console.log(x); // 25

x*=4; // x= x*4;
console.log(x); // 100

x/=10; // x=x/10;
console.log(x); // 10

x++; // x=x+1;
console.log(x); // 11

x--; // x=x-1;
console.log(x); // 10


// Comparsion Operator
console.log(ageJonas>ageSarah); // Greater than
console.log(ageSarah>=18); // Greater than equal to

const isFullAge = ageSarah>=18;

console.log(now -1991 > now - 2018);

// Big question is here -- How does javaScript know if it should do the math first or if it should do the comparsion first ? */


// Lecture 17  Template Literals

/*const firstName = 'Rakesh';
const job = 'Developer';
const birthYear = 1999;
const year = 2037;
const jonas = "I'm " + firstName + ', a' + (year - birthYear) + 'years old' + job + '!';
console.log(jonas);

const jonasNew = `I'm ${firstName} a ${year-birthYear} years old ${job} !`;
console.log(jonasNew);
*/

// Lecture 18 -- if else statements or control statement
// Example 1

/*
const age = 15;

if(age>=18){
    console.log("Sarah can start driving license");
} else{
    const yearsLeft = 18-age;
    console.log(`Sarah is too young. Wait another ${yearsLeft} years:)`);
}

// example 2
const birthYear = 1991;
let century;

if(birthYear<=2000){
    century=20;
}
else{
    century = 21;
}
console.log(century);

// exmple 3
let currentAge = 18;

if(currentAge <=18 ){
    console.log("You can Vote");
}
else{
    console.log("You cannot Vote");
}
*/

// lectur 20 Type Conversion and coercion

// Type Conversion 
/*
const inputYear = '1991';
console.log(inputYear+18);
console.log(inputYear, "This is string value");

console.log("Now we are getting to convert string to number manually");
console.log(Number(inputYear),inputYear);
console.log("finally converted from string to number ");
console.log(inputYear+18);
console.log(Number(inputYear)+18);

console.log(typeof NaN);
console.log(String(23),23);

// Type Coercion
console.log('I am ' + 23 + ' years old');
console.log('23'-'10'-3);
console.log('23' * '2');
console.log('23' / '2');

// lets play a some Guess game :)
let n = '1' + 1;
console.log(n);
n = n-1;
console.log(n);

console.log(2+3+4+'5');
console.log('10'-'4'-'3'-2 + '5');

*/

/*
// lecture 21 -- truthy and falsy values
console.log(Boolean(0));
console.log(Boolean(undefined));
console.log(Boolean('Jonas'));
console.log(Boolean({}));
console.log(Boolean(''));


//lets see how type corcerison work on if else satatemnts:
const money = 0;
if(money){
    console.log("Don;t spend it all :)");
}else{
    console.log("You should get a job");
}

let height;
if(height){
    console.log("YAY! height is defined");
}else{
    console.log("Height is UNDEFINED");
}
*/

// lecture 22 Equality operators ==vs====
/*const age = '18';
if(age === 18 ) console.log('You just became an adult :D (strict)');
if(age == 18 ) console.log('You just became an adult :D (loose)');

// lets ask the user for his favourite number unsing promt function
prompt("What's your favourite number");
const favourite = prompt("What's your favourite number");
console.log(favourite);
console.log(typeof favourite);

if(favourite == 23){  // '23' == 23
    console.log("Cool! 23 is an amazing number");
}

// Here we covert string to number through Number function
const favourite = Number(prompt ("What's your favourite number?"));
console.log(favourite);
console.log(typeof favourite);

if(favourite === 23){ // 23 === 23 (Now here we convert string value to Number)
    console.log('Cool! 23 is an amazing number!');
} else if (favourite === 7){
    console.log('7 is also cool number number!');
} else if(favourite ===9){
    console.log('Cool! 23 is an amazing number!');
} else {
    console.log('Number is not 23 or 9 or 23');
}


const favourite = Number(prompt("What's your favourite number?"));
console.log(favourite);
console.log(typeof favourite);

if(favourite === 23){ // 23 === 23 (Now here we convert string value to Number)
    console.log("Cool! 23 is an amazing number");
}else if(favourite === 7){
    console.log("7 is also a Cool number");
}else {
    console.log("Number is not 23 or 7");
}
if(favourite!==23) console.log("Why not 23?");



const favourite2 = Number(prompt ("What's your favourite number?"));
console.log(favourite2);
console.log(typeof favourite2);

if(favourite2 ===23){ // 23 === 23 (Now here we convert string value to Number)
    console.log('Cool! 23 is an amazing number!');
}
if(favourite2 ===9){
    console.log('Cool! 9 is also an amazing number!');
}
if(favourite2 ===7){
    console.log('Cool! 7 is also an amazing number!');
} else {
    console.log(favourite2, 'is not a cool number');
}
*/

// Lecture 23 Boolean Logic
/*let age = 16;

const A = age >=30; //console.log(A);
const B = age < 30; //console.log(B);

// ! A
console.log(!A);

// AND --> A AND B
console.log(A && B);

// OR --> A OR B
console.log(A || B);

// AND --> !A AND B
console.log(!A && B);

// // OR --> A OR !B
console.log(A || !B);
*/

// Lecture 24 Logical Operators
/*
const hasDriversLicense = true; // A
remember this a variable A

const hasGoodVision = true; // B
remember this a variable B

console.log(hasDriversLicense && hasGoodVision);
console.log(hasDriversLicense || hasGoodVision);
console.log(!hasDriversLicense);

const shouldDrive = hasDriversLicense && hasGoodVision;

if (shouldDrive) {
    console.log('Sarah is able to drive');
} else {
    console.log('someone else should drive..');
}

if (hasDriversLicense && hasGoodVision) {
    console.log('Sarah is able to drive');
} else {
    console.log('Someone else should drive..');
}

const isTried = true;
remember this a variable C

console.log(hasDriversLicense || hasGoodVision || tried);
console.log(hasDriversLicense && hasGoodVision && tried);

if (hasDriversLicense && hasGoodVision && !isTried) {
    console.log('Sarah is able to drive');
} else {
    console.log('Someone else should drive..');
}
*/

// L26 The Switch Statement
/*
// syntax: switch()-->Vairaible name or conditon{
//     ----
//     ----
//     ----
// }
const day = 'tuesday';

switch(day){
    case 'monday': // day === monday // stict equality by deafult it uses..
        console.log('Plan course structure');
        console.log('Go to coding meetup');
        break;
    case 'tuesday':
        console.log('Preparing theory videos');
        break;
    case 'wednesday': // (samll trick)..same code for two different values
    case 'thursday':  // same output for wednesday & thursday
        console.log('write example codes');
        break;
    case 'friday':
        console.log('Record videos');
        break;
    case 'saturday':
    case 'sunday':
        console.log('Enjoy the weekned :D');
        break;
    default:
    console.log('Not a valid day!')
}

// If else if version
if(day === 'monday'){
    console.log('Plan course structure');
    console.log('Go to coding meetup');
} else if(day === 'tuesday'){
    console.log('Preparing theory videos')
} else if(day === 'wednesday' || day === 'thursday'){
    console.log('write examples codes');
} else if(day === 'friday'){
    console.log('Records videos');
} else if(day === 'saturday' || day === 'sunday'){
    console.log('Enjoy weekened');
} else {
    console.log('Not a valid day!');
}
*/


const hasDriverLicense = true;
const hasGoodVision = true;
const isTried = false;

if (hasDriverLicense && hasGoodVision && !isTried) {
    console.log('Sarah is able to drive');
} else {
    console.log("Someone else is driving");
}

