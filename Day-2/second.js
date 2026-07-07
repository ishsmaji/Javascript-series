console.log("Second")


//Var - can be redecleared

var name="Isha"
console.log(name)
var name="Katu"
console.log(name)

//Let - can be reassigned

let nameTwo="Isha"
console.log(nameTwo)
nameTwo="Katu"
console.log(nameTwo)

//Const - can't be redecleared and reassigned

const nameThree="Isha"
console.log(nameThree)



//undefined - A variable is decleared but not assign any value 

let sport;
console.log(sport)

//Null - explicitely define an empty value

let empty=null;
console.log(empty)


//Object 

let student={
    name:"Isha",
    age:"23"
}

student.name="Katu"
console.log(student)

//Array


let arr=[1,2,3,4]
console.log(arr)


//Premitive stored in Stack 

//Non-premitive stored in heap


/*
3 steps -

Tokenizing
Parsing
*/


//Task

let personName="Test"
let personeAge="23"
let isStudent="true"
let favLanguage="Java"

console.log(personName,personeAge,isStudent,favLanguage)

