// scope in js represents accessing and visiblity of a variable in the files
// there are three scopes in javascript global scope:variables can be accessed from anywhere in the file 
// 2.block scope:variables declared inside the blocks such as if else,loops,etc can be accessed inside the block itself.
// only variables declared with let and const keyword will follow block scope.
// local scope or function scope :local scope in js represents a variable which has been declared inside the function can be accessible inside the function itself,known as local or function scope
// whether it is created using let or var or const .
//  console.log(a);
// var a="jothika"
// console.log(a);
// console.log(b);
// var b="babu"
// console.log(b);
// // console.log(c);
// let c="induma"
// console.log(c);
// let d="kavya";
// console.log(d)
// let e="malar";
// console.log(e);
// // console.log(f);
// const f="jo"
// console.log(f)
// // console.log(g);
// let g=9;
// console.log(g);
// any variable created using var it will have global scope
// any variable created using let and const it will have script scope we cannnot use before intialisation no value will be printed .
var num1=7
console.log(num1)
for(let i=1; i<=10;i++){
    console.log(i);
}
    if(true){
        var a="sheila"
        console.log(a)
        let b="jo"
        console.log(b)
        const c="shakkeela"
        console.log(c)
    }
console.log(a)
// console.log(b)
// console.log(c)
//outside the scope then it is script scope and inside the scope let and const have script and block scope
//any particular variable only accessible only inside the function function scope
//  let g;
// console.log(g);
let myname="jothika";
console.log(myname);
// function printmyname(){
//     var firstname="faf duplesis"
//     console.log(firstname)
//     let secondname="VIRAT";
//     console.log(secondname)
//     const thirdname="jaddu"
//     console.log(thirdname);
// }
// printmyname();
// function mmyname(){
//     let favoriteplayer="virat"
//     console.log(favoriteplayer);
//     console.log(mmyname);
// }
// mmyname();
//closure is a method which allows  declare variables in parent
// closure is a function that remebers and aaccesses variables from its outer scope even after the outer function has finished executing
// closure is a function or mechanism by which we can access a variable which has been declared inside parent function.it is created when we are accessing a variable inside a child function which has been declared inside parent function


let mydataa = "Shanu"
console.log(mydataa)
function Parent () {
let amount = "5 lac"
function Child () {
console.log(amount)
}
return Child
}
let returnedData = Parent()
console.log(returnedData)
returnedData()

let j = 7
function firstFun () {
    let b = "Radha"
    console.log("I am first function")
    return b
}

firstFun()
function secondFun () {
    console.log("I am second Function")
    return firstFun()
}
secondFun()
// /! Loops in JavaScript
//? Loops in JavaScript refers to run the particular block of code based on certain condtion until and unless it is getting false. It is a control flow statement which is used to execute the code again and again based on certain condition.

//! Difference between for, while and do while loop
//? for loop: Used when the number of iterations is known, checking the condition before each run.
//? while loop: Used when the iteration count is unknown, checking the condition before running, meaning it may never execute.
//? do-while loop: Ensures the code block executes at least once, checking the condition after the first execution

//! There are several loops in JavaScript
//? 1. While Loop
let count = 0
while(count<=10){
console.log(count)
count++
}

// while(count <= 100){
// if(count %9 == 0){
// console.log(count)
// }
// count++
// }
//? 2. do While loop
// let num1 = 10
// do{
// console.log(num1)
// }while(num1 < 5)
// //? 3. for Loop
// for(let i = 0; i<=1000; i++ ){
// console.log("I am so sorry", i , "times")
// }

//! Tasks based on our loops
for(let i = 0; i < 4; i++){
    let star = ""
    for (let j = 0; j <4; j++){
        star+="*"
    }
    console.log(star)
}

for(let i = 0; i < 4; i++){
    let star = ""
    for (let j = 0; j <= i; j++){
        star+="*"
    }
    console.log(star)
}
/! Loops in JavaScript
//? Loops in JavaScript refers to run the particular block of code based on certain condtion until and unless it is getting false. It is a control flow statement which is used to execute the code again and again based on certain condition.

//! Difference between for, while and do while loop
//? for loop: Used when the number of iterations is known, checking the condition before each run.
//? while loop: Used when the iteration count is unknown, checking the condition before running, meaning it may never execute.
//? do-while loop: Ensures the code block executes at least once, checking the condition after the first execution

//! There are several loops in JavaScript
//? 1. While Loop
let count = 0
// while(count<=10){
// console.log(count)
// count++
// }

// while(count <= 100){
// if(count %9 == 0){
// console.log(count)
// }
// count++
// }
//? 2. do While loop
// let num1 = 10
// do{
// console.log(num1)
// }while(num1 < 5)
// //? 3. for Loop
// for(let i = 0; i<=1000; i++ ){
// console.log("I am so sorry", i , "times")
// }

//! Tasks based on our loops
for(let i = 0; i < 4; i++){
    let star = ""
    for (let j = 0; j <4; j++){
        star+="*"
    }
    console.log(star)
}

for(let i = 0; i < 4; i++){
    let star = ""
    for (let j = 0; j <= i; j++){
        star+="*"
    }
    console.log(star)
}
/! Loops in JavaScript
//? Loops in JavaScript refers to run the particular block of code based on certain condtion until and unless it is getting false. It is a control flow statement which is used to execute the code again and again based on certain condition.

//! Difference between for, while and do while loop
//? for loop: Used when the number of iterations is known, checking the condition before each run.
//? while loop: Used when the iteration count is unknown, checking the condition before running, meaning it may never execute.
//? do-while loop: Ensures the code block executes at least once, checking the condition after the first execution

//! There are several loops in JavaScript
//? 1. While Loop
let count = 0
// while(count<=10){
// console.log(count)
// count++
// }

// while(count <= 100){
// if(count %9 == 0){
// console.log(count)
// }
// count++
// }
//? 2. do While loop
// let num1 = 10
// do{
// console.log(num1)
// }while(num1 < 5)
// //? 3. for Loop
// for(let i = 0; i<=1000; i++ ){
// console.log("I am so sorry", i , "times")
// }

//! Tasks based on our loops
for(let i = 0; i < 4; i++){
    let star = ""
    for (let j = 0; j <4; j++){
        star+="*"
    }
    console.log(star)
}

for(let i = 0; i < 4; i++){
    let star = ""
    for (let j = 0; j <= i; j++){
        star+="*"
    }
    console.log(star)
}
/! Loops in JavaScript
//? Loops in JavaScript refers to run the particular block of code based on certain condtion until and unless it is getting false. It is a control flow statement which is used to execute the code again and again based on certain condition.

//! Difference between for, while and do while loop
//? for loop: Used when the number of iterations is known, checking the condition before each run.
//? while loop: Used when the iteration count is unknown, checking the condition before running, meaning it may never execute.
//? do-while loop: Ensures the code block executes at least once, checking the condition after the first execution

//! There are several loops in JavaScript
//? 1. While Loop
let count = 0
// while(count<=10){
// console.log(count)
// count++
// }

// while(count <= 100){
// if(count %9 == 0){
// console.log(count)
// }
// count++
// }
//? 2. do While loop
// let num1 = 10
// do{
// console.log(num1)
// }while(num1 < 5)
// //? 3. for Loop
// for(let i = 0; i<=1000; i++ ){
// console.log("I am so sorry", i , "times")
// }

//! Tasks based on our loops
for(let i = 0; i < 4; i++){
    let star = ""
    for (let j = 0; j <4; j++){
        star+="*"
    }
    console.log(star)
}

for(let i = 0; i < 4; i++){
    let star = ""
    for (let j = 0; j <= i; j++){
        star+="*"
    }
    console.log(star)
}
// greet()

//! Function
//? Function is a piece of block of Reusable code which is used to perform some specific tasks. We can create a function using function keyword followed by function name followed by parentheses followed by block of codes. In JavaScript we have various functions. 

//! Named Function / Function Declaration / Function Definition
//? A function which is defined along with the name is known as Named Function. It supports hoisting.
function greet() {
    let a = 0
    while (a <= 10) {
        console.log(a)
        a++
    }
}

//! Function Invoking or calling
//? Function invoking refers to calling a function and getting the output returned or printed by function.
// greet()

// greet()

// greet()

//! Hoisting
//? Hoisting is a mechanism by which we can call a function or variable or class at the top of their scope. Means we can call the function, variable or classes before its declarations.

//? Parameters and Arguments
//? The parentheses used after the declaring of the function name is known as Parameter block. It is a block where all the passed arguments resides. Here we will have variables to store each and every arguments value. 

//? The parentheses used while calling the function is known as arguments block by using this block we can send some value to the functions for expected output. Here we can pass any value whether it is primitive or non primitive.

function sumOfTwoVariables(firstValue, secondValue) {
    console.log("Sum of Two values is: ", firstValue + secondValue)
}

// sumOfTwoVariables(20, 40)
// sumOfTwoVariables()// NaN: By default the parameter will have the value as undefined and here we have two parameters in the function we are trying to get sum of two undefined value so it will return NaN.
// sumOfTwoVariables(10, 100, 20, 200)

function evenOrOdd(a) {
    if (a % 2 === 0) {
        console.log("It is an even number")
    } else {
        console.log("It is an odd number")
    }
}
// evenOrOdd(9)

function fullName(firstName, lastName) {
    // console.log(firstName + lastName)
    if (!lastName || typeof lastName === "boolean") {
        console.log(firstName)
    } else {
        console.log(firstName + lastName)
    }
}
// fullName("Amarjeet", null)
// fullName("Shahil" , NaN)
// fullName("Shahil" , null)
// fullName("Shahil" , "")
// fullName("Shahil" , undefined)
// fullName("Shahil" , false)
// fullName("Shahil" , true)

//! Anonymous Function
//? A funciton created without using any name that is anonymous function.

// function () {
// console.log("Hii I am an Anonymous Function...")
// }

//! Function Expression
//? A function stored inside a variable is known as Function expression. we can call this functions using their variable names.
let anonymousFun = function () {
    console.log("Hii I am an Anonymous Function...")
}

// anonymousFun()

let namedFun = function myName() {
    console.log("Hii this is Shanu!!")
}
// myName()
// namedFun()

//! Arrow Function
//? Arrow function is a shorthand function by which we can create a function without using function keyword. It was introduced in ES6. It is used to optimize the syntax.

let myArrowFun = () => console.log("Hi this is an arrow function")
myArrowFun()

let anotherArrow = () => {
    console.log("Hii this is also an arrow function")

    return "Lord Murugan"
}

let returnedValue = anotherArrow()
console.log(returnedValue)

//! implicit return: Returning a value from a function without using return keyword is known as implicit return.
let implicitReturn = () => "Hii this is Shanu"
let returnedData = implicitReturn()
console.log(returnedData);

//! IIFE Function
//? IIFE stands for Immediately Invoked Function Expression. It will get executed as soon as it is declared. It will be executed only once in the entire webpage lifecycle.

(function () {
    console.log("I am an IIFE function")
})();

(function () {
    console.log("I am an IIFE function 2.0")
}())

//! Nested Function
//? A function declared inside a function is known as Nested Function.
function Parent() {
    console.log("I am Parent Function")
    function Child() {
        console.log("I am Child Function")
    }
    Child()
}
Parent()

//! Function Currying
//? Function currying in JavaScript is a functional programming technique where a function that takes multiple arguments is transformed into a sequence of nested functions, each taking a single argument at a time.
//? Function currying is a technique by which we can call a nested returned function using one extra parentheses.
function firstFun() {
    console.log("I am first function")
    function secondFun() {
        console.log("I am second Function")
    }
    return secondFun
}
firstFun()()

//! Higher Order Function and Callback Function
//? A function which accepts another function as an argument is known as Higher Order Function (HOF). It can return a new function also.

//? A function which is passed as an argument is known as callback function.

function result(a) {
    console.log(a)
    a(100, 50)
}

function sum (firstnum, secnum) {
    console.log(firstnum + secnum, " from Higher Order Function")
}
result(sum)

function hof (a) {
    console.log("I am an Higher Order Function")
    a(90)
}
hof(function () {
    console.log("I am a callback Function")
})

hof(()=>console.log("I am a callback function using arrow function"))
hof(_=>console.log("I am a callback function using arrow function2.0"))
hof(a=>{
    console.log(a)
})

//? Write a function to count how many vowels are present inside a string
let str = "Shanu"

function countVowel (str) {
    let count = 0
    for(let i = 0; i<str.length; i++){
        if(str[i] == "a"||str[i] == "e"||str[i] == "i"||str[i] == "o"||str[i] == "u"){
            count++
        }
    }
    console.log(count)
}

countVowel("education")
;