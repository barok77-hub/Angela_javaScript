// var a = 2;
// var b;
// b=a;

// console.log(b)

//=======================================
//Bracket Notation
//=======================================
// var name = "Biruk";
// var lastName = "Abayneh"

// var firstLetter = name[3];
// console.log(firstLetter)

// var lastFirst = lastName[6];
// console.log(lastFirst);

// const person1 = {};
// person1["firstName"] = "Mario";
// person1["lastName"] = "Rossi";

// console.log(person1.firstName);

// const person2 = {
//   firstName: "John",
//   lastName: "Doe",
// };

// console.log(person2["lastName"]);

//=======================================
//String immutability
//=======================================

// var myStr = "jello World";
// myStr[0]="H";
// console.log(myStr);

//=======================================================
//Bracket Notation to Find Nth Character in String
//=========================================================

// const name = "Ayele"
// strLength = name.length
// console.log(name[2])
// console.log(strLength)

//=======================================================
//Bracket Notation to Find Last Character in String
//=========================================================

// const lname = "Kefelewu"
// let strLength2 = lname[lname.length-1]
// console.log(strLength2)

// var myVar = "Freecodecamp";
// var lastLetter=myVar[myVar.length-1];
// console.log(lastLetter);

//=======================================================
//Word Blanks
//=========================================================
//  function wordBank(myNoun,myAdjective, myVerb,myAdverb){
//   var result = "";
//   result+="The "+myAdjective+" "+myNoun+" "+myVerb+" to the store  "+myAdverb
//   return result;
//  }

//  console.log(wordBank("dog","big","ran","quickly"));
//  console.log(wordBank("Car","white","sprint","quickly"));

//=======================================================
//Arrays
//=========================================================

// var ourArray =["John",23];
//     //Nested Arrays
// var newArray = [ourArray,["Bitanya",19]]
// console.log(newArray[0])

//=======================================================
//Modify array data
//=========================================================
// var ourArray = [18,64,89]
// ourArray[1]=99;
// console.log(ourArray);

// let names = ["yeab" ,"yoni", "fikadu",]
// const newArray= names.push("keab","shalom")
// console.log(names)
// names.pop();
// console.log(names)
// names.unshift("kebede")
// console.log(names)
// names.shift()
// console.log(names)
//=======================================================
//Multi-Dimensional Arrays
//=========================================================
// var ourArray = [[1,2,3],[4,5,6],[7,8,9]]
// var myData = ourArray[2][1];
// console.log(myData)

// var students = [['abebe','ayele','aster'],['biruk','birutukuan','beza'],['chaye','cherenet','china']]
// console.log(students[1][1])

//=======================================================
//Manipulate Arrays with push()/pop()/Shift()
//=========================================================

// var ourArray = ["Stimpson","J","Cat"];
// ourArray.push(["happy","joy"]);
// console.log(ourArray);

// var removedFromArray= ourArray.pop();
// console.log(removedFromArray);
// console.log(ourArray)

// var shiftRemoved = ourArray.shift();
// console.log(shiftRemoved);

// var unshiftRemoved = ourArray.unshift("Happy");
// console.log(ourArray)

//=======================================================
// Reusable code with functions
//=========================================================

// function test(name){
//   console.log("Heyya world!!"+name)
// }

// test("Biruk");
//Passing argument

// function add(a,b){
//   console.log(a+b)}
// add(10,5)

//=======================================================
//Global Scope and Functions
//=========================================================

//  function myLocalScope(){
//   var myVar = 5;
//   console.log(myVar);
//  }
//  myLocalScope();

// var outerWear = "T-shirt";
// function myOutfit(){
//   var outerWear = "sweater";
//   return outerWear;
// }

// console.log(myOutfit());

// function sub(a,b){
//   return a-b;
// }
// console.log(sub(90,20));

//=======================================================
//Undefined Value Returned from a Function
//=========================================================

//=======================================================
//Assignment with Returned Value
//=========================================================
// var changed = 0;

// function change(num){
// return(num+5)/3
// }
// changed = change(10);
// console.log(changed)

// var valus = 0;

// function add(a, b) {
//   return a + b;
// }
// valus = add(4, 6);
// console.log(valus);

// var process = 0;
// function processArg(num){
//   return (num*1);
// }
// process = processArg(6);
// console.log(process)

//=======================================================
//Boolean values
//=========================================================

//=======================================================
//Equality Operator
//=========================================================

// function testequality(val){
//   if(val==12){
//     return "Equal"
//   }
//   return "Not Equal!!"
// }

// console.log(testequality(11));

//=======================================================
//Equality Operator && Non-equality Operator
//=========================================================
// function testGreaterThan(val){
//   if(val>100){
//     console.log(`The ${val} is Greater than 100.`)
//   }
//   if(val>50){
//     console.log(`The ${val} is Greater than 50.`)
//   }
//   if(val>10){
//     console.log(`The ${val} is Greater than 10.`)
//   }
// }

// testGreaterThan(30)

//=======================================================
//comparison with logical operator and/or
//=========================================================

// function testLogicalAnd(val){
//   if (val<=50  && val>= 25){
//     return 'yes'
//   }
//   return 'no'
// }
// console.log(testLogicalAnd(26))

// function testLogicalOr(val){
//   if(val <10 || val >20 ){
//     return 'outside'
//   }
//   return 'inside'
// }

// console.log(testLogicalOr(83));

//=======================================================
//Else Statement || else if
//=========================================================

// function testUnderFive(val){

// if(val>5){
//   return 'Bigger than 5';
// }
// else if(val===5) {
//   return 'It is 5'
// }
// else{
//   return 'It is under 5'
// }

// }

// console.log(testUnderFive(8));

//=======================================================
//Logical Order in if Else statement ==> the order matter
//========================================================

//=======================================================
//Switch Statements
//========================================================

// function caseInSwitch(val){
//         var answer = '';

//  switch(val){
//         case 1:
//                 answer = 'Alpha'
//                 break;
//         case 2:
//                 answer = 'Beta'
//                 break;
//         case 3:
//                 answer = 'Gamma'
//                 break;
//  }
// return answer;
// }

// console.log(caseInSwitch(1))

//=======================================================
//Multiple Identical Options in switch
//========================================================

// function MultAccess(val){
//         var result = '';

//  switch(val){
//     case 'A':
//     case 'a':
//     result = 'Excellent !!';
//      break;

//      case 'B':
//      case 'b':
//     result = 'Very Good !!'
//     break;

//      case 'C':
//      case 'c':
//     result = 'Good !!'
//     break;

//      case 'D':
//      case 'd':
//     result = 'Very Good !!'
//     break;

//  }

//  return result;
// }
//  console.log(MultAccess('b'))
//=======================================================
//Replacing If Else Chains with Switch
//========================================================

// function chainToSwitch(x){
//         var answer=""

// switch(x){
//     case 'bob':
//         answer = "Marley";
//         break;

//     case 42:
//         answer = "The Answer";
//         break;
//     case 1:
//         answer = "There is no #1";
//         break;
//     case 99:
//         answer = "Missed me by this much!";
//         break;

// }
// return answer;
// }

// console.log(chainToSwitch(1));

//=======================================================
//Returning Boolean values
//========================================================

// function isLess(a,b){
//         return a<b;

// }
// console.log(isLess(20,31))

//=======================================================
//Build JavaScript Objects
//========================================================

// var ourDog = {
//         "name":"Camper",
//         "legs":4,
//         "tails":1,
//         "friends":["everythings!"]}
// console.log(ourDog.name)

//                 //update
// ourDog.name="Happy Camper";
// console.log(ourDog.name)

// ourDog["bark"]= "woof"
// console.log(ourDog.bark)

//                 //Deleting
// delete ourDog.bark
// console.log(ourDog)
// Using Objects for Lookups

// var phoneticLookup = {
//         "alpha":"Adams",
//         "bravo":"Boston",
//         "Charlie":"Chicago",
//         "delta":"Denver",
// }
// console.log(phoneticLookup.Charlie)

//testing Objects for Properties

// Manipulating Complex Objects

//=======================================================
//Accessing Nested Objects
//========================================================

// var myStorage = {
//         "car":{
//             "inside": {
//                 "glove box" :"maps",
//                 "passenger seat":"crumbs"
//             },
//             "outside" :{
//                 "trunk ":"jack"
//             }
//         }
// }

// console.log(myStorage.car.inside["glove box"])

//=======================================================
//Accessing Object Properties with Bracket Notation
//========================================================

// var Human = {
//         "First name":"Biruk ",
//         "Last name":"Abayneh",
//         "age":24
// }

// console.log(Human["Last name"])

//=======================================================
//Accessing Nested Arrays
//========================================================

// var myPlants = [{
//         type :"flowers",
//         list:["rose",
//               "tulip",
//               "dandelion"
//             ]
// } ,
//   {
//         type:"trees",
//         list:[
//                 "fir",
//                 "pine",
//                 "birch"
//         ]
//    }

// ]

// var secondname = myPlants[1].list[1]
// console.log(secondname)

//=======================================================
//Record Collection
//========================================================
// var Collection ={
//         "2548":{
//           "album":"Slippery When Wet",
//           "artist":"Bon Jovi",
//           "tracks":[
//                 "Let It Rock ",
//                 "Your Give Love a Bad Name"
//           ],

//         },
//         "2468":{
//           "album":"1999",
//           "artist":"Prince",
//           "tracks":[
//                 "1999 ",
//                 "Little Red Corvette"
//           ],

//         },
//         "1245":{
//           "artist":"Rober Palmer",
//           "tracks":[ ],

//         },
// }
