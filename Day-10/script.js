console.log("Day-10")

/* var - if we assign any varibale with var in global scoope
        that particular variable will be
        added  as a property to window object 
        */


/* Block scope - Variable decleared using let and const inside 
                 a block can't be accessed outside the block 
                 */

//Example - 1

let user = "Alice";

function outer() {
    function inner() {
        console.log(user);
    }
    let user = "Bob";
    inner();
}

outer();

/*Output- Bob (Because of scoope chain 
         always try to find the nearest value */

//Example -2 

let total = 0; 

function add(num) {
    total += num;
}

add(5);
add(10);
console.log(total);

//Ouput - 15

/*
first add(5) wiill run and the total=5 
again add(10) will run and now tottal value is 5 so ouput is 15

*/

//Example 3 -  Create a function with a nested function and log a variable from the parent function.

function bark(){
    let animal="Dog"
    function animalname()
    {
        console.log(animal)
    }
    animalname()
}

bark()


//Example -4 : 4. Use a loop inside a function and declare a variable inside the loop. Can you access it outside?

//Answer - No because of block scoope

//Example  -5 Write a function that tries to access a variable declared inside another function.


// function bark(){
    
//     function animalname()
//     {
//         let animal="Cat"
//         console.log(animal)
//     }
//     animalname()
//     console.log(animal)
// }

// bark()

//Example -6
// console.log(a);
// let a = 10;

//Output- Error 

//Example -7 

// function showAge() {
//     let age = 25;
//     console.log(age);
// }

// console.log(age);

//Ouput- It will cause an error

//Example -8 

let message = "Hello";

function outer() {
    let message = "Hi";

    function inner() {
        console.log(message);
    }

    inner();
}

outer();

//Output -Hi (It will take the closest value)


//Example -9 

let x = "Global";

function outer() {
    let x = "Outer";

    function inner() {
        let x = "Inner";
        console.log(x);
    }

    inner();
}

outer();

//Output - Inner

//Example -10 

function counter() {
    let count = 0;
    return function () {
        count--;
        console.log(count);
    };
}

const reduce = counter();
reduce();
reduce();

//Output- -1, -2


