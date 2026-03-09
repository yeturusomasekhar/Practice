// section :1

// 1. Check number is greater than 10
// // let num = 15;
// if (num > 10) {
//   console.log("Number is big");
// }

//2. Check even or odd

// let num = 7;
// if (num % 2 === 0) {
//   console.log("Even");
// } else {
//   console.log("Odd");
// }

// 3. Check temperature

// let temp = 35;
// if (temp > 30) {
//   console.log("Hot");
// } else {
//   console.log("Cool");
// }

// 4.Check positive or negative
// let num = -5;
// if (num >= 0) {
//   console.log("Positive");
// } else {
//   console.log("Negative");
// }

// 5.Check number is even and not equal to 0
// let num = 8;
// if (num % 2 === 0 && num !== 0) {
//   console.log("Valid even number");
// }

// section :2

// 1. Grade system:

// let marks = 85;
// if (marks >= 90) {
//   console.log("Grade A");
// } else if (marks >= 75) {
//   console.log("Grade B");
// } else if (marks >= 50) {
//   console.log("Grade C");
// } else {
//   console.log("Fail");
// }

// 2. Age category

// let age = 20;

// if (age < 13) {
//   console.log("Child");
// } else if (age < 20) {
//   console.log("Teenager");
// } else if (age < 60) {
//   console.log("Adult");
// } else {
//   console.log("Senior");
// }

// 3. Greeting message
// let time = 10;

// if (time < 12) {
//   console.log("Good Morning");
// } else if (time < 18) {
//   console.log("Good Afternoon");
// } else {
//   console.log("Good Evening");
// }

// SECTION 3 — Switch:

// 1. Day of week
// let day = 2;

// switch(day) {
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("Tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   default:
//     console.log("Invalid day");
// }

// 2. Traffic light
// let light = "red";

// switch(light) {
//   case "red":
//     console.log("Stop");
//     break;

//   case "yellow":
//     console.log("Ready");
//     break;

//   case "green":
//     console.log("Go");
//     break;
// }

// SECTION 4 — For Loop:

// 1. Print numbers 1–10

// for(let i = 1; i <= 10; i++){
//   console.log(i);
// }

// 2. Print 10–1

// for(let i = 10; i >= 1; i--){
//   console.log(i);
// }

// 3. Even numbers 1–20

// for(let i = 1; i <= 20; i++){
//   if(i % 2 === 0){
//     console.log(i);
//   }
// }

// 4. Multiples of 5

// for(let i = 1; i <= 50; i++){
//   if(i % 5 === 0){
//     console.log(i);
//   }
// }

// SECTION 5 — While Loop:

// 1. Print numbers 1–5

// let i = 1;

// while(i <= 5){
//   console.log(i);
//   i++;
// }

// 2. Sum numbers 1–10

// let i = 1;
// let sum = 0;

// while(i <= 10){
//   sum += i;
//   i++;
// }

// console.log(sum);

// SECTION 6 — Do While:
// let i = 1;

// do {
//   console.log(i);
//   i++;
// } while(i <= 5);

// SECTION 7 — For Of (Arrays):
// Array example
// let fruits = ["Apple", "Mango", "Orange"];

// for(let fruit of fruits){
//   console.log(fruit);
// }

// Count characters

// let name = "sekhar";

// for(let char of name){
//   console.log(char);
// }

// SECTION 8 — For In (Objects):

// let person = {
//   name: "sekhar",
//   age: 28,
//   city: "Hyderabad"
// };

// for(let key in person){
//   console.log(key, person[key]);
// }

// SECTION 9 — Functions:
// 1. Addition function

// function add(a, b){
//   return a + b;
// }

// console.log(add(5,3));

// 2. Square of number

// function square(num){
//   return num * num;
// }

// console.log(square(6));