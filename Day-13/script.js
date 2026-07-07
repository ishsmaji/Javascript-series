"use strict"
console.log("Day-13")

//If we are accessing the value of this at the global level then this will refer window object

//Inside of an object - Implicit Binding
const employee={
    id:101,
    name:"isha",
    salary:"50000",
    returnthis: function(){
        return this;
        /*
        value of this is bound to object on which 
        we have invocked the method 
        */
    },

    getName:function(){
        return `${this.name}`
    }
}

console.log("Employee Id",employee.id);
console.log("This inside the employee object", employee.returnthis())
console.log("Name of employee",employee.getName())

//2
const Tom={
    name:"Tom",
    age:7
}
const Jerry={
    name:"Jerry",
    age:3
}

function greetMe(obj){
    obj.logMessage=function(){
        console.log(` ${this.name} is ${this.age} years old`)
    }

    console.log(obj)
}

greetMe(Tom);
Tom.logMessage();

//Inside Function

function sayName(){
    console.log("Hello There",this) //This refers to window object
}
sayName()

function outer(a)
{
    console.log("Outer",this)

    return function inner(e)
    {
        console.log("Inner",this)
    }
}

const outerResult=outer(10)
outerResult(3)


//Arrow function 

const getFood=()=>this;
console.log("Arrow function defined in global scoope",getFood())
/*
this keyword inside an arrow function always bound to the context of 
the parent scoope of where you have defined the arrow function

*/


const food={
    fruitName:"mango",
    colour:"Green",

    getFood: ()=> `${this.fruitName} is ${this.colour}`,
    getnewFood: function(){
        return `${this.fruitName} is ${this.colour}`;
    },
    getsecond:function(){
        return ()=>`${this.fruitName} is ${this.colour}`;
    }
}

//This returns undefined because this always refers to the parent object 
//which is global 

console.log(food.getFood())
console.log(food.getnewFood())
const secondfood=food.getsecond();
console.log("Arrow function under parent scoope",secondfood())


//Explicit Binding - Call , Apply and Bind

//Call 

function greeting(){
    console.log(`hello ${this.name} i'm ${this.age} years old`);
}

const user={
    name:"Isha",
    age:23
}
greeting.call(user);

//Call with parameter

function hobby(hobby1, hobby2){
    console.log(this.name+ 'likes'+ hobby1 + 'and' + hobby2 );
}

const person={
    name:"Isha",
}
hobby.call(person, 'math' ,'code');

//Apply Method
 
const hobbiesToApply=["sleeping","eating"];
hobby.apply(person,hobbiesToApply);

//Bind

const newHobbies=function (hobby1, hobby2){
    console.log(this.name+ 'likes'+ hobby1 + 'and' + hobby2 );
}

const Officer={
    name:"Bob",
}

const newfn=newHobbies.bind(Officer);
newfn("Sleeping","Eating");

