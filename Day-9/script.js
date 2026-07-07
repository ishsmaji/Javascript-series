console.log("Day-9")


///this and window will run first in Global exceutation context

/*  Hoisting in JavaScript is a behavior where variable
 and function declarations are moved to the top of their
scope (global or function scope) before the code executes. */

/* 
Tempural Dead Zone - An area where you can't access a variable 
until it is initialized
*/


//Example-1

console.log("Your name",name);
var name;
name="tom";
console.log("Your name",name);


//Global Execution Context
//Creation  Phase : name is decleared as undefined 
/* Execution Phase : 1. print first line - Your name
                    without showing and error because 
                    name is already decleared 
                    2. Assign a value 
                    3. Print the line with value 
                    */

//Function Hoisting

bark();
function bark()
{
    console.log("Bhwe")
    animal()
}

function animal()
{
    console.log("Dog")
}


/*

Global Ececution Context

Creation Phase :
1.bark() initialize and memory create 
2. animal() initialize and memory create 


Execution Phase :
1. Functional execution Phase for bark()
cp:
ep: print the value

*/




//Example 

test()
var test=function()
{
    console.log(first)
}

/*
Global Execution Context

Creation Phase 
1. Initialize variable name as undefined
Execution Phase :
2. we call the variable as function thats why its throw an error

*/


//Task - 1 : Expian Temporal Dead Zone by creating 3 variables in side a block. Post the code as your answer.


{
  // TDZ starts here for all 3 variables (a, b, c)

  // console.log(a); // ❌ ReferenceError: Cannot access 'a' before initialization
  // console.log(b); // ❌ ReferenceError: Cannot access 'b' before initialization
  // console.log(c); // ❌ ReferenceError: Cannot access 'c' before initialization

  let a = 10;        // ✅ TDZ ends for a here
  const b = 20;      // ✅ TDZ ends for b here
  let c;             // ✅ TDZ ends for c here (initialized as undefined)

  console.log(a);    // 10
  console.log(b);    // 20
  console.log(c);    // undefined

  c = 30;
  console.log(c);    // 30
}



