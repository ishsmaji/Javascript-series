console.log("Day-12")

let user={
    name:"Isha",
    age:23,
    "is-queen":true
}
console.log(user.name)
console.log(user["is-queen"]) 
user["movie_lover"]=true
user.isTeenager=false;

console.log(user)

user.age=22
delete user["movie_lover"]
console.log(user)


// const somekey="age";
// console.log(user[somekey]);

// let car=prompt("What is your favourite car");

// const favcar={
//     [car]:5
// }
// console.log(favcar)

//Constructor Function 

function car(name,model){
    this.name=name,
    this.model=model
}

const bmwcar=new car("CMW","X1")
console.log(bmwcar)


const person=new Object()
person.name="Isha"
person.age="23"
console.log(person)


// //Factory 

// const createNewUser(name,age){
//     return {
//         name,
//         age
//     }
// }

// const user1=createUser("Isha1",23)
// console.log(user1)
// const user2=createUser("Isha2",23)
// console.log(user2)


let profile={
    name:"Isha",
    company:"KMC-SHARP",
    message:function(){
        console.log(`${this.name} works in ${this.company}`)
    },
    address:{
        city:"Tarakeswar",
        state:"West Bengal",
        pin:"712401",
        greeting:function(){
            console.log("Welcome to India")
        }
    },
    salary:undefined
}

console.log(profile.name);
console.log(profile.company);
profile.message();
console.log(profile.address.city);
console.log(profile.address.state);
profile.address.greeting();
console.log("salary" in profile)
if(!profile.salary)
{
    console.log("This salary property doesn't exist")
}

for(let key in profile)
{
    console.log(key)
    console.log(profile[key])
}
console.log(Object.keys(profile))

//object reference

const fruit={name:"mango"}
const onemorefruit={name:"mango"}

console.log(fruit===onemorefruit)//false

// fruit=onemorefruit
// console.log(fruit===onemorefruit)//true


//Static Methods 

const target={a:1,b:2}
const source={c:3,d:4}

const returnObj=Object.assign(target,source)
console.log(returnObj)


//Object to Array
const newObj={
    a:1,
    b:2
}

const myArr=Object.entries(newObj)
console.log(myArr)

//Array to Object

const entries=new Map([
    ["foo","bar"],
    ["age",23]
])
const objentries=Object.fromEntries(entries)
console.log(objentries)
const emp={
    salary:100
}
Object.freeze(emp)
console.log(emp)
emp.salary=200
console.log(emp)
console.log(Object.isFrozen(emp))

//seal vs freez


//Object Destructuring

const student = {
    'name': 'John Williamson',
    'age': 9,
    'std': 3,
    'subjects': ['Maths', 'English', 'EVS'],
    'parents': {
        'father': 'Brown Williamson',
        'mother': 'Sophia',
        'email': 'john-parents@abcde.com'
    },
    'address': {
        'street': '65/2, brooklyn road',
        'city': 'Carterton',
        'country': 'New Zealand',
        'zip': 5791
    }
}


const {name,age  , meal="bread"}=student
console.log(name,age , meal)

const{subjects,noOfSubjects=subjects.length}=student
console.log(subjects,noOfSubjects)

const{std:standred}=student
console.log(standred)

const{address:{zip}}=student
console.log(zip)

function sendEmail({parents:{email}}){
    console.log(`please send email to ${email}}`)
}

sendEmail(student)

const{name:anotherName,subjects:anotherSub }=student
console.log(anotherName,anotherSub)

const students = [
    {
        'name': 'William', 
        'grade': 'A'
    },
    {
        'name': 'Tom',
        'grade': 'A+'
    },
    {
        'name': 'Bob',
        'grade': 'B'
    }
];


for( let {name,grade} of students)
{
    console.log(name,grade)
}

//Optional Chain

const employee={
    slaray:{
        bonus:200
    }
}
const nameOne=employee.department?.name
console.log(nameOne)

//1
const userOne = { name: "Alex", age: undefined };
console.log(userOne.age ?? "Not provided");

//2
const obj = Object.freeze({ a: 1 });
obj.a = 2;
console.log(obj.a);//1
//We can't modify a frozen object value

//3
const personOne = {
  personName: "Tapas",
  company: {
    name: "tapaScript",
    location: {
      city: "Bangalore",
      zip: "94107"
    }
  }
};

const{personName,company:{name:companyName,location:{city}}}=personOne
console.log(personName,companyName,city)


//4

const studentTwo = {
    name: "John Doe",
    age: 16,
    grades: [90,98,97]
};


//8
const personThree = { name: "John" };
const newPerson = personThree;
newPerson.name = "Doe";
console.log(personThree.name);//Doe

/*
We are not creating a copy.
Both variables point to the same memory reference.
*/


//10
const users = [
  {
      'name': 'Alex',
      'address': '15th Park Avenue',
      'age': 43
  },
  {
      'name': 'Bob',
      'address': 'Canada',
      'age': 53
  },
  {
      'name': 'Carl',
      'address': 'Bangalore',
      'age': 26
  }
];

for( let {name,address,age} of users)
{
    console.log(name,address,age)
}



