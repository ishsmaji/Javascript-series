console.log("Day-6")

//Parameter is the placeholder of the  variables that we pass  as an input while declearing or define a function 
//Argument - Actual values that will replace those variables while calling the function

//Rest Parameter

function calculateThis(x,y,...rest)
{
    console.log(x,y,...rest);
}
calculateThis(1,2,3,4,5,6,7,8,9,10)

//Nested Function 

function outer()
{
    console.log("Outer")
    return function inner()
    {
        console.log("Inner")
    }
//    inner();
}

outer();
console.log(outer())

//Callback Function 

function foo(func){
    console.log("foo")
    func();
}

foo(function(){
    console.log("bar")
})


//Pure Function 

let greetingMessage="Hello"

function pureFunction(name)
{
    return greetingMessage + name;
}
console.log(pureFunction("World"))
console.log(pureFunction("World"))
greetingMessage="Pure"
console.log(pureFunction("World"))
console.log(pureFunction("World"))
console.log(pureFunction("World"))

//Higher Order Function 

function getCamera(camera)
{
    camera();
}
getCamera(function(){
    console.log("SONY")
})

function returnfunc()
{
    return function(){
        console.log("Hello")
    }
}
const refun=returnfunc();
refun();

//Arrow Function

let getMe=()=>console.log("Hello")
getMe();

//IIFE(Immediately Invocked Function Expression)
(function(){
    console.log("IIFE")
})()

// Recursion

function fetchWater(count) {
    if (count === 0) {
        console.log("No more water is remaining");
        return;
    }
    console.log("Fetching water.....", count);
    fetchWater(count - 1);
}

fetchWater(10);



// Write a Function to Convert Celsius to Fahrenheit
function weatherConverter(c){
    return (c*9/5)+32;
}

console.log(weatherConverter(25))

//Create a Function to Find the Maximum of Two Numbers
function maxNum(a,b)
{
    if(a>b)
    {
      return a
    }
    else{
        return b;
    }
}
console.log(maxNum(10,20))
console.log(maxNum(-10,-20))


//Function to Check if a String is a Palindrome

function reverseString(str)
{
    let clean=str.toLowerCase().replace(/[^a-z0-9]/g);
    let reverse=clean.split('').reverse().join('');
    return reverse==clean;
}

console.log(reverseString("madam"))
console.log(reverseString("hello"))

//Write a Function to Find Factorial of a Number

function fact(num)
{
    let fact=1;
    for(let i=1;i<=num;i++)
    {
        fact=fact*i;
    }
    return fact;
}

console.log(fact(5))
console.log(fact(4))

//Write a function to Count Vowels in a String
function countVowels(str)
{
    return str
           .toLowerCase()
           .split('')
           .filter(char=>'aeiou'.includes(char)).length;
}

console.log(countVowels("hello"))
console.log(countVowels("world"))


//Write a Function to Capitalize the First Letter of Each Word in a Sentence

function captilize(sentence)
{
    let words=sentence.split(" ");
    for(let i=0;i<words.length;i++) 
    {
        words[i]=words[i].charAt(0).toUpperCase()+words[i].slice(1);
    }
    return words.join(" ");
}
console.log(captilize("hello world"))


//Use an IIFE to Print “Hello, JavaScript!”

(function(name){
    console.log("Hello",name)
})("Javascript")

//Create a Simple Callback Function
//Write a function greet(name, callback), where callback prints a message using the name parameter.
function greet(name,func)
{
    func(name);
}
greet("Isha",function(name){
    console.log("Hello",name)
})


/*
Create Call Stack Execution Diagram for this flow
function f1() {}
function f2() {
    f1();
}
f2();

Answer :
IN - f2()
     f1()
Out- f1()
     f2()


*/

/*

Create Call Stack Execution Diagram for this flow
function f1() {}
function f2() {}
function f3() {
    f1();
}
f2();
f3();
f1();

IN -> f2() call and excute
      f3 - in 
      f1- in 
      f1 excute first 
      f3 - excute
*/



