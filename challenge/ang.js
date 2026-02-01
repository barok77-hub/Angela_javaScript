// function lifeInWeek(age) {
//   var reaminingYear = 70 - age;
//   var days = reaminingYear * 365;
//   var week = reaminingYear * 52;
//   var month = reaminingYear * 12;
//   console.log(
//     `At this point in your life, you have approximately ${reaminingYear} years remaining, which translates to nearly ${month} months, about ${week} weeks, or roughly ${days} days to utilize wisely.`
//   );
// }
// lifeInWeek(24);

//output and return values
// creating function

// function getMilk(money){
//   return money%1.5
// }
// var change= getMilk(6)
// console.log(change)

//BM Calculator
// function bmCalculator(weight, height) {
//   var bm = weight / Math.pow(height,2);
//   return bm
// }

// bm = bmCalculator(65, 1.8);
// Math.round(bm)
// console.log(bm)

// Random number
//   var name = prompt ("Please enter you name")
//   var names = prompt ("Please enter you name")

//   function loveInPercent(){
//         var love = Math.random()*100
//         return love
//   }
//   loveInPercent()

// console.log(` ${name} and ${names} level is ${love}`)

//control flow
// if statement
// if (condition) {
//excute this code
// } else {
// }

// if else statement syntax

// if (condition2) {
// } else condition3;
// {
// }

// if else if else

// if (condition1) {
// } else if (condition2) {
// } else {
// }

//switch

// switch(expression1){

//   case 'a':
//             console.log("this is A")
//             break;
//   case 'b':
//             console.log("this is b")
//             break;
//    case 'c':
//             console.log("this is c")
//             break;
//   case 'd':
//             console.log("this is d")
//             break;
// }

// hr
// 6am - 12pm Good Morning
// 12pm- 6am : Good afternoon

// let hr = 18;

// if (hr>=6 && 12>hr){
//      console.log("Good morning")
// }
// else if (12>=hr && 6>hr){
//   console.log("Good Afternoon!")
// }
// else{
//   console.log("Good Evening!")
// }

// let age = 2;
// if (age>=18) {
//   console.log("You are old enough to visit this site");
// } else {
//   console.log("What are you doing here?");
//}

//booleans
// let isStudent = true;
// if(isStudent){
//   console.log("You are student!")
// }
// else {
//   console.log("You are NOT Student!!")
// }
//Nested if Statement

// let logIn = false;
// isAdmin = false;

// if (logIn) {
//   if (isAdmin) {
//     console.log("Well-come to admine page!");
//   } else {
//     console.log("Well-come to our service!");
//   }
// } else {
//   console.log("Please Signup in the link below!");
// }

// let pass = true;
// let grade = 80;
// if (grade > 60) {
//   console.log("You Passed the exam!");
//   if (grade >= 90) {
//     console.log("You got A");
//   } else if (grade < 90 && 80 <= grade) {
//     console.log("You got B");
//   } else grade < 70 && 60 < grade;
//   console.log("You got c");
// } else {
//   console.log("Keep Trying!!");
// }

//logical operator
//Login Validation

// let username = "biruk"
// let password = "qwrnmklreq"
// let checkpass =password.length

// console.log(checkpass)

// if( username!==null){
//   console.log("Please enter your username")
// }
// else if(checkpass<=8) {
//   console.log("Enter Valide password!")
// }

// if ( username!==null && checkpass>=8){
//   console.log("Well come to Ango Gerreda Project!!")
//   console.log("You are login into Ango Gerreda Project!!")}
//   else {
//     console.log("Check your your password and username")
//   }

//    to be leap year

//    year/4==0 -->leap year
//    year/100!==0 -->not leap year

//  year/400==0
// let year = 2026;

// if (year % 4 === 0) {
//   if (  year % 100 == 0 && year % 400 === 0 ) {
//     console.log("Leap year");
//   }
//   else {
//     console.log("Not Leap year!")
//   }
// } else {
//   console.log("Also not a Leap year!");
// }

// fuzz buzz Challenge

//   for ( let number=0; number<=100; number++){
//     if (number%3==0&&number%5==0){
//   console.log("FuzzBuzz")}

// else if (number%3==0){
//     console.log("Fuzz")
// }
// else if(number%5==0){
//     console.log("Buzz")
// }
// else {
//   console.log(number)
// }
//   }

//     var gustname =["angela","jack","pam","james","lara","jason"];
// var name =  prompt("what is your name?");
// if(gustname.includes(name)){
//     console.log("Well come to our Party!")
// }else{
//     console.log("May be next time!")
// }

// var names = ["Angela", "Ben", "Jenny", "Michael", "Chloe"]

// function payer(){
//   let index = Math.random()

//   let payeris =
//   console.log(`${payeris} is going to buy lunch today!`)
// }
// let i =0
// while ( i<5){
//   console.log(i)
//   i++;
// }

//

// var output = [];
// var count = 1;

// function fuzbuz() {
//   while (count <= 100) {
//     if (count % 3 == 0 && count % 5 == 0) {
//       output.push("fuzbuz");
//     } else if (count % 3 == 0) {
//       output.push("fuz");
//     } else if (count % 5 == 0) {
//       output.push("buz");
//     } else {
//       output.push(count);
//     }
//     count++;
//   }
//   console.log(output);
// }

//Fibonacci sequence
let output = [];
let n;
let max = 9;
let lengths = n.length;
let lastVal = output[lengths];
let secVal = output[lengths - 1];

for (var n = 1; n < max; n++) {
  if (lengths == 1) {
    output.push(0);
  } else if (lengths == 2) {
    output.push(1);
  } else {
    output.push(lastVal + secVal);
  }

  console.log(output)
}


function fibnocciGenerator(n){


}