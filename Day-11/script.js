console.log("Day-11")

/*

Clouser - Clouser is a function that can remember its variable 
          from its outer function even after the outer function
          has been exceuted

*/

//Example-1

function outer()
{
    let count=10;
    return function inner()
    {
        console.log(count)
    }
}

let func=outer() 
console.log(func())


//Example-2
            
function outer()
{
    let increament=0;
    return function inner()
    {
        increament++;
        console.log(increament);
    }
}

let result=outer() 

result();
result();
result();
result();



//Example - 3

function outer() {
    let count = 0;
    return function inner() {
        count++;
        console.log(count);
    };
}
const counter = outer();
counter();//1
counter();//2


//Example -4 

function testClosure() {
    let x = 10;
    return function () {
        return x * x;
    };
}
console.log(testClosure()());//100

//Example -5

function clickhandeler()
{
    let clickcount=0

    document.getElementById("click").addEventListener("click", function(){
        clickcount++;
        console.log(`Button clicked ${clickcount} times`)
    })
}

clickhandeler()


//Example-6

function createMultiplier(multiplier){
    let num=multiplier;
    return  function inner()
    {
        num=num*num;
        console.log(num)
    }
}

let response=createMultiplier(5);

response()
response()


//Example-7

// What happens if a closure references an object?
//The object remains in memory as long as the closure exists


//Example -8 

function counterline()
{
    let number=0;
    return{
        "increment":function ()
        {
           number++;
           console.log(number)
        },
        "decreament":function ()
        {
           number--;
           console.log(number)
        },
        "reset":function ()
        {
           number=0;
           console.log(number)
        }
    }
}

let res=counterline()

res.increment();
res.increment();
res.increment();
res.increment();
res.increment();
res.decreament();
res.reset(); 


