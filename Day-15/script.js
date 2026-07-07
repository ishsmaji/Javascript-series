console.log("Day-15")


const alphabet=["a","b","c","d","e","f"];
for(let i=0;i<=alphabet.length-1;i++)
{
    console.log(`index of ${i} element is ${alphabet[i]}`);
}

//Add elements in an Array
//Push()--Insert element in the end of the Array
const ref=alphabet.push("g");
console.log(ref)//alphabet.length
console.log(alphabet);

//unshift()-Insert elemnt at the start or begineeing of the array
const unshift=alphabet.unshift("Z");
console.log(unshift)//alphabet.length
console.log(alphabet); 
 
//Remove singel element from an Array
//pop-end
console.log(alphabet)
const popreturn=alphabet.pop();
console.log(popreturn);  
console.log(alphabet)

//shift-start  
console.log(alphabet)  
const shiftreturn=alphabet.shift();
console.log(shiftreturn);
console.log(alphabet)

//Copy or Clone an Array
const seperator=alphabet.slice();
console.log("alphabet",alphabet);
console.log("seperator",seperator);
console.log(alphabet===seperator)

//How to determine if a value is an array in js 
console.log(Array.isArray(alphabet))
console.log(Array.isArray('1'));
console.log(Array.isArray({"name":0}));
console.log(Array.isArray([]));
console.log(Array.isArray({}));

//Array Destructuring
const [firstName, age, section] = ['isha', 23, 'A'];
console.log(firstName, age, section);

const[one,two="2"]=["1"];
console.log(one,two)

const[four,,six]=[4,5,6]
console.log(four,six);

//Nested Array

let number=[1,2,3,4,[12,34,56]];
console.log(number[4][2]);
const num=number[4]
const write=num[2];
console.log(write)
let[,,,,[,,three]]=number;
console.log(three)


//const [...rest]=[...spread]
//REST Parameter
const [name,roll,...rest]=["isha",2,"A",23]
console.log(name,roll,rest);

//Spread Operator
const list=["a","b","c"]
const newlist=[...list,"d","e"];
console.log(newlist)
console.log(list)

//Swapping
let myName="Isha"
let myRoll=2;
[first,second]=[myRoll,myName]
console.log(first,second)  

//Merge

let vowel=["a","e","i"]
let consonant=["b","c","d"]
let Merge=[...vowel,...consonant]
console.log(Merge)


//Array
const arr1=["12","34","56"];
const arr2=new Array(7);

arr1.length=9;
console.log(arr1)
console.log(arr2)

//concat() - join array

let firstArray=["1","2","3"];
let secondArray=["4","5","6"];
let ThirdArray=["7","8","9"];

let concatResult=firstArray.concat(secondArray,ThirdArray);
console.log(concatResult)

//Join()

const fruits=["Apple","Banana","Mango"];
const joined=fruits.join('<+>')
console.log(joined)

// [].join() -----always return " " string

//fill() - Muted the same array

const color=["white","blue","green"];
color.fill("pink");
console.log(color)
color.fill("yellow",1,3);
console.log(color)

//includes()

const nameArray=["abc","def","ghi"]

console.log(nameArray.includes("abc"));

//indexOf()

console.log(nameArray.indexOf("ghi"))

//reverse()

console.log(nameArray.reverse())

//sort()
//default sorting order is assending
//The default sort() method converts the elements types into strings

const fruitsArray=[
    'mango',
    'apple',
    'banana',
    'oragne'
]

console.log(fruitsArray.sort())

fruitsArray.sort(function(a,b){
    return a===b?0:a>b?-1:1
})

console.log("Sort array in decending",fruitsArray)

let ages=[2,10,12,400,90,34];

console.log("ages with default sorting",ages.sort(function(a,b){
    return a===b?0:a>b?1:-1
})
)

//splice()
//splice(start, deletecount, item,item1,item2)

const names=["isha","lisa","disha","nisha","anisha"]

// console.log(names.splice(0,1,"hey"))
console.log(names)
console.log(names.splice(2,1,"zack"))

//at()

const junkfood=["eggroll","chaw","maggie","pakora","colddrinks"]

console.log(junkfood.at(1));
console.log(junkfood.at(2));
console.log(junkfood.at(-1));
console.log(junkfood.at(-2));


//copywithin()
//copywithin(target,start,end)

const array=[12,34,56,78,90]

console.log(array.copyWithin(0,2,3))//

console.log(array.copyWithin(0,4))


//flat()
const array1=[12,34,56,[23,4,[56]]]

console.log(array1.flat())
console.log(array1.flat(2));

const array2=[2,[3,[4,[5,[6]]]]]

console.log(array1.flat(Infinity))


//groupBy

const employee=[
    {name:"Isha",dept:"IT",salary:200},
    {name:"Lisa",dept:"sales",salary:900},
    {name:"Mone",dept:"HR",salary:100},
    {name:"tiya",dept:"IT",salary:2000},
    {name:"Keya",dept:"sales",salary:50}
]

const groupbyDept=Object.groupBy(employee,({dept})=>dept)
console.log(groupbyDept)

const salaryhike=Object.groupBy(employee,({salary})=>{
    return salary>200?"More than 200":"Less than 200"
}) 
console.log(salaryhike)


//Immutibility

//toReversed()

const Array3=[12,34,56,78]

console.log(Array3)

const reverseItem=Array3.toReversed();
console.log(reverseItem)

//toSorted

const month=["jan","dec","mar","apri"];

const sortmonth=month.toSorted();
console.log(month);
console.log(sortmonth);

//toSpliced()

const splicemonth=month.toSpliced(1,0,"nov")
console.log(splicemonth)

//with

const numbers=[12,3,23,45,55];

const positiveWithArray=numbers.with(2,6)//[index,value]
console.log(positiveWithArray)

const negativeWithArray=numbers.with(-2,-6)
console.log(negativeWithArray)


//Array-Like

const arr_like={0:"a",1:"b",2:"c",length:3};
console.log(arr_like);
arr_like[2]//c
console.log(arr_like.length);//3
console.log("is array?",Array.isArray(arr_like));
console.log("is object?", arr_like instanceof Object);

function checkArgs()
{
    console.log("Array Like args",arguments);
    const argArr=[...arguments];
    console.log("Converted array args",argArr);
    argArr.forEach((item)=>{
        console.log(item)
    })
}

checkArgs("a","b","c")

//form

console.log("HTML array-like",document.getElementsByTagName("li"))
const collectionArray=Array.from(document.getElementsByTagName("li"))
console.log("converted array",collectionArray)

//filter()

let customers = [
  {
    id: 1,
    f_name: "Abby",
    l_name: "Thomas",
    gender: "M",
    married: true,
    age: 60,
    expense: 500,
    purchased: ["Shampoo", "Toys", "Book"]
  },
  {
    id: 2,
    f_name: "Isha",
    l_name: "Maji",
    gender: "F",
    married: true,
    age: 23,
    expense: 1200,
    purchased: ["Laptop", "Bag"]
  },
  {
    id: 3,
    f_name: "Rahul",
    l_name: "Sharma",
    gender: "M",
    married: false,
    age: 8,
    expense: 800,
    purchased: ["Shoes", "Watch", "Perfume", "Book"]
  }
];

const seniorCustomers=customers.filter((customer)=>{
    return customer.age>50;
})

console.log(seniorCustomers)

//map()

const customerWithFullName=customers.map((customer)=>{
    let title=" ";

    if(customer.gender==='M')
    {
        title="Mr";
    }
    else if(customer.gender==='f' && customer.married===true){
        title="Mrs";
    }
    else{
        title="Ms"
    }

    customer['full_name']=`${title} ${customer.f_name} ${customer.l_name}`;
    return customer;
})

console.log(customerWithFullName)

//reduce()
/*
arr.reduce(
    reducer(
    accumulator,
    currentValue,
    index,
    array),
    initialValue
)

A reducer function which is also called as callback function 
to be called on each elemnt of the array
*/

const reducerarray=[1,2,3,4,5,6,7]

const resultarra=reducerarray.reduce((accumulator,currentValue)=>{
    return accumulator+currentValue;
},0)

console.log(resultarra)

//Avarage age of customer who have purchase a book

let count=0;
const avarageAge=customers.reduce((accumulator,customer)=>{
    if(customer.purchased.includes("Book")){
        count++;
        accumulator=accumulator+customer.age;
    }
    return accumulator;
},0)

console.log("Avarage age of customer who have purchase a book",avarageAge/count)

//reduceRight() - right to left

const reduceright=reducerarray.reduceRight((accumulator,currentValue)=>{
    return accumulator-currentValue;
},0)

console.log(reduceright)

//some() - if atleast one condition is true then it will return true , otherwise false

const hasYoungCustomer=customers.some((customer)=>{
    return customer.age<10;
})

console.log("present any young customer",hasYoungCustomer);

//every() - when all condition will be satisfied then return true

const isMarried=customers.every((customer)=>{
    return customer.married;
})

console.log("Is everyone married",isMarried)

//find() - found young customer
//findLast() - right to left

const youngcustomer=customers.find((customer)=>{
    return customer.age<10;
})

console.log("young customer is ",youngcustomer.f_name)

//use case - Get the total amont spent by all married customers

const totalexpence=customers.filter((customer)=>{
                             return customer.married;
                             })
                             .map((customerExpence)=>{
                                return customerExpence.expense;
                             })
                             .reduce((accumulator,customerExpence)=>{
                                return accumulator+customerExpence;
                             })
console.log("Total amount spent by all married customers",totalexpence)


//forEach

//difference between foreach , map and reduce

const foreacharray=[1,2,3,4,5]

let sum=0;

foreacharray.forEach((item)=>{
    sum=sum+item;
})

console.log(sum)

//entries

const arritr=foreacharray.entries();
console.log(arritr)
for(const [index,value] of arritr)
{
    console.log(index,value)
}

//values()

const arritr2=foreacharray.values();
console.log(arritr)
for(const value of arritr2)
{
    console.log(value)
}

//flatmap()

const lastArray=[1,2,3,4]
console.log("simple map",lastArray.map((item)=>item*2))
console.log("simple map",lastArray.flatMap((item)=>item*2))

console.log("complex map",lastArray.map((item)=>[item*2]))
console.log("complex map",lastArray.flatMap((item)=>[item*2]))




//Task-1: Create an array of 5 elements using the Array Constructor.

const arr=new Array("a","b","c","d","e")

console.log(arr);


//Task-2 : Create an array of 3 empty slots.

const emptyArray=new Array(3)

console.log(secondArray);


//Task-3 : Create an array of 6 elements using the Array literals and access the fourth element in the array using its length property.

const thirdArray=["apple","ball","cat","dog","egg","food"];

console.log(thirdArray[3]);

//Task-4 : Use the for loop on the above array to print elements in the odd index.

for(let i=1;i<thirdArray.length;i++)
{
    if(i%2!==0)
    {
        console.log(thirdArray[i])
    }
}

//Task -5 : Add one element at the front and the end of an array.
const endThirdArray=thirdArray.push("Zero");
const startthirdArray=thirdArray.unshift("Google")

console.log(endThirdArray);
console.log(startthirdArray);
console.log(thirdArray);

//Task - 6 : Remove an element from the front and the end of an array.

console.log(thirdArray.pop());
console.log(thirdArray.shift());
console.log(thirdArray)

//Task - 7 : Create an array containing the name of your favourite foods(10 foods). Destructure the 6th food element from the array using destructuring.

const favFood=["tea","cofee" ,"biscuits" , "roll","chaw","biriyani","chicken","fish","mutton","egg"]
const [,,,,,sixfood,,,,]=favFood;
console.log(sixfood)

//Task - 8 :Take out the last 8 food items from the above array using the Array destructuring. Hint: rest parameter.
const[oneFood,twofood,threefood,fourfood,fivefood,sixfoody,...restpara]=favFood;
console.log(restpara)

//Task - 9 : Clone an Array(Shallow cloning)
const shallowfood=favFood.slice();
console.log(shallowfood)

//Task-10 : Empty an array using its length property

favFood.length=0;
console.log(favFood)

//Task -11 : Create an array of 10 elements(number 1 to 10). Resize the array to length 6 once you find the number 5 in that array. Hint: Use for-loop.

const elArray=[1,2,3,4,5,6,7,8,9,10];
for(let i=1;i<elArray.length;i++)
{
    if(elArray[i]===5)
    {
        elArray.length=6;
        break;
    }
}

 console.log(elArray)

 //Task -12 : Create an Array of 10 elements. Use the splice() method to empty the array.
 const twelveArray=[1,2,3,4,5,6,7,8,9,10];
 twelveArray.splice(0,10);
 console.log(twelveArray)


//Task -13 : Create an Array of 10 elements. You can empty the array in multiple ways: using the length property, using the pop() method, using the shift() method, setting the array with [], or the splice() method. Which among these methods are most efficient and why?
 /*
 Setting array.length = 0 is the most efficient way because it clears the array instantly without looping or creating a new array
 */

 //Task -14 :What happens when you concatenate two empty arrays?

 const arrayfourthteen=[]
 const arrayfourthteentwo=[]
 console.log(arrayfourthteen.concat(arrayfourthteentwo))

 //Answer is : It also return an empty array

 //Task -15 : How can you check if a value is partially matching with any of the elements of an Array?

 /*

 includes() → checks partial text inside a string

some() → checks at least one element

*/

//Task -16 : What is the difference between the slice() and splice() methods?
/*
slice() creates a copy without changing the array, while splice() 
modifies the original array by adding or removing elements.
*/

//Task -17 : Create an Array of alphanumeric strings. Sort the elements in both ascending and descending orders. You must be doing this in an immutable way such that the source array never gets modified.

const alphaNumArray = ["tea","cofee" ,"biscuits" , "roll","chaw","biriyani","chicken","fish","mutton","egg"];
const clonealphaNumArray=[...alphaNumArray].sort();
const descclonealphaNumArray=[...alphaNumArray].sort().reverse();
console.log(alphaNumArray)
console.log(descclonealphaNumArray)
console.log(clonealphaNumArray)

//Task -18 :  Can you give examples of sparse and dense arrays?
//Dense = data everywhere

const eighteenArray=["a","b","c","d"];

//Sparce Array - gaps inside
const sparseArray = ["apple", , , "banana"];

//Task -19 : Give a practical usages of the .fill() method

/*
The .fill() method is used to initialize or reset arrays 
with default values, commonly used in UI loading states, games, 
and data resets.
*/

//Task -20 : How to convert an array to a string?
/*
An array can be converted into a string using .join()
 or .toString(), where .join() is preferred because
  it allows custom separators.
*/
const twentyArr=[1,2,3,4,5,6]
const updatetwentyArr=twentyArr.join("|");
console.log(updatetwentyArr)
const updatetwentyArrTwo=twentyArr.toString();
console.log(updatetwentyArrTwo);


const employees = [
  { id: 1, name: "Alice", departmentId: 1, salary: 5000 },
  { id: 2, name: "Bob", departmentId: 2, salary: 7000 },
  { id: 3, name: "Charlie", departmentId: 3, salary: 4500 },
  { id: 4, name: "Diana", departmentId: 1, salary: 5500 },
  { id: 5, name: "Edward", departmentId: 2, salary: 8000 },
  { id: 6, name: "Fiona", departmentId: 4, salary: 6000 },
  { id: 7, name: "George", departmentId: 3, salary: 5200 },
  { id: 8, name: "Helen", departmentId: 4, salary: 7200 },
  { id: 9, name: "Ian", departmentId: 2, salary: 4800 },
  { id: 10, name: "Jane", departmentId: 1, salary: 5100 },
];

const departments = [
  { id: 1, name: "HR" },
  { id: 2, name: "Engineering" },
  { id: 3, name: "Marketing" },
  { id: 4, name: "Sales" },
];


//Task -21 : Can you filter employees who work in the "Engineering" department?

const filterEmployees=employees.filter((employee)=>{
    return employee.departmentId===2;
})

console.log(filterEmployees)

//Task -22 : Create a new array that combines employee names and department names in the format: "Alice (HR)"

const combineResult = employees.map((employee) => {
  const department = departments.find(
    (dept) => dept.id === employee.departmentId
  );

  return `${employee.name} (${department.name})`;
});

console.log(combineResult);


//Task -23 : Find the highest salary among employees.

const highestSalary=employees.reduce((max,employee)=>{
   return employee.salary>max?employee.salary:max;
},0)

console.log(highestSalary)

//Task - 24 :Check if there is at least one employee in the "Sales" department.
const salesDept=employees.some((emp)=>{
    return emp.departmentId===4;
})

console.log(salesDept)

//25  - Write a function to filter employees earning more than 6000.

const employeewithhighsalary=employees.filter((emp)=>{
    return emp.salary>6000; 
})
console.log(employeewithhighsalary)

//26 - Create an array of employee names only.
const employeeWithName=employees.map((emp)=>{
    return emp.name;
})

console.log(employeeWithName)

//27 - Create an array of employee names only.

const totalSalary=employees.reduce((sum,emp)=>{
    return sum=sum+emp.salary;
},0)

console.log(totalSalary)

//28 - Is there any employee earning less than 5000?

const lessSalary=employees.some((emp)=>{
    return emp.salary<5000;
})
console.log(lessSalary)

//29 - Find the first employee who earns exactly 5100.

const excatsalary=employees.find((emp)=>{
    return emp.salary===5100;
})
console.log(excatsalary)

//30 - Find the last employee in the "HR" department.

const lastEmpInHR=employees.findLast((emp)=>{
    return emp.departmentId===1;
})
console.log(lastEmpInHR)

//31 - Find the first employee in the "Marketing" department.
const firstEmpinMarketing=employees.find((emp)=>{
    return emp.departmentId===3;
})
console.log(firstEmpinMarketing)

//32 - Check if all employees earn more than 4000.

const allempearing=employees.every((emp)=>{
    return emp.salary>4000;
})
console.log(allempearing)

//33 - Find the first employee in the "Sales" and "HR" department.
const empInSalesandHR=employees.filter((emp)=>{
    return emp.departmentId===1 || emp.departmentId===4;
})

console.log(empInSalesandHR)

//34 - Verify if all employees belong to a department listed in the departments array.
const verifyemp=employees.every((emp)=>{
    return departments.some((dept)=>(dept.id===emp.departmentId))
})

console.log(verifyemp)

//36 - Extract all employee names into a single array.

const allemployeeWithName=employees.map((emp)=>{
    return emp.name;
})

console.log(allemployeeWithName)


//37 - Increment each employee's salary by 10%
const incrementsalary=employees.map((emp)=>{
    return emp.salary+(emp.salary*10)/100;
})

console.log(incrementsalary)

//38 - Assume each employee can have multiple skills. Create an array of employee skills and flatten them. Example: [{name: "Alice", skills: ["Excel", "Management"]}, ...].

const employeeSkills = [
  { name: "Alice", skills: ["Excel", "Management"] },
  { name: "Bob", skills: ["JavaScript", "React"] },
  { name: "Charlie", skills: ["Marketing", "SEO"] },
  { name: "Diana", skills: ["HR", "Communication"] }
];

const allskills=employeeSkills.flatMap((emp)=>{
    return emp.skills;
})

console.log(allskills)


//39 - Find the total salary of all employees working in the "Engineering" department.

const totalsalaryineng=employees.reduce((sum,emp)=>{
    if(emp.departmentId===2){
        return sum=sum+emp.salary;
    }
    return sum;
},0)

console.log(totalsalaryineng)


//40 - Check if there is any department where all employees earn more than 5000.
const deptwithsalary=departments.some((dept)=>{
    const empwithdept=employees.filter((emp)=>{
        return emp.departmentId===dept.id;
    })

    return(
        empwithdept.length>0 &&
        empwithdept.every((emp)=>emp.salary>500)
    )
})
console.log(deptwithsalary)

//41 -  Assume each employee has a projects array (e.g., { id: 1, name: "Alice", projects: ["Project A", "Project B"] }). Find the total number of unique projects being handled across all employees.
const employeeswithProject = [
  { id: 1, name: "Alice", projects: ["Project A", "Project B"] },
  { id: 2, name: "Bob", projects: ["Project B", "Project C"] },
  { id: 3, name: "Charlie", projects: ["Project A", "Project D"] },
  { id: 4, name: "Diana", projects: ["Project E"] }
];


const allproject = employeeswithProject.map((emp)=>{
    return emp.projects
})

const flatproject=allproject.flat();
console.log(flatproject)


//42 - For each employee, find their department name and return an array of employee names with their department names.

const namewithdept=employees.map((emp)=>{
    const dept=departments.find((dept)=>(dept.id===emp.departmentId))
    return `${emp.name} (${dept.name})`

})

console.log(namewithdept)

//43 - Get a list of names of employees earning more than 6000.

const listofemp=employees.filter(emp=>(emp.salary>6000))
                          .map(emp=> emp.name)

console.log(listofemp)


//44 - Write a for-of loop to print the names of all employees from the employees array.
 
for(let emp of employees)
{
    console.log(emp.name)
}



//45 - Using a for-of loop, print the names of employees earning more than 5000.

for(let emp of employees)
{
    if(emp.salary>5000)
    {
        console.log(emp.name);
    }
}


//46 - Modify the for-of loop to destructure each employee object and log their name and salary.

for(let {name,salary} of employees)
{
  console.log(`${name} +  ${salary}`)
}

//47 - Write a for-of loop to match employees with their departments and print the results.

for(let name of employees)
{
  for(let department of departments)
  {
    if(name.departmentId===department.id)
    {
      console.log(name.name,department.name)
    }
  }
}

// 48 -Use Array.prototype.entries() with a for-of loop to print the index and name of each employee.

const solution=employees.entries();
for(const  [index,name] of solution)
{
  console.log(index,name)
}


//49 - Given the array-like object below, access the second element and log it:
const arrayLike = { 0: "First", 1: "Second", length: 2 };
console.log(arrayLike[1])

//50 

//51 

//52 - Merge these two arrays into a single array:

const array511 = [1, 2 ];
const array512 = [3,4];
const array513=[...array511,...array512]
console.log(array513)


//53 - Create an array of n duplicate values using Array.from. Input: Create an array with 5 "A" values. Output: ["A", "A", "A", "A", "A"]
  const result = Array.from({length : 5},()=>'A')
  console.log(result)


//54 - Use Array.from to convert a string like "Hello" into an array of characters.

const turnIntoChar=Array.from("Hello")
console.log(turnIntoChar)


//55 -For the array, ['apple', 'banana', 'apricot', 'mango', 'blueberry'], group words by their first letter using group().

const fruits55=['apple', 'banana', 'apricot', 'mango', 'blueberry'];
const groupFruits=fruits55.group(word=>word[0])
console.log(groupFruits)

//56 

//57 

// 58 - Find the median of [5, 2, 9, 1, 3, 6, 8].

const array58=[5, 2, 9, 1, 3, 6, 8];

const sortArray58=array58.sort((a,b)=>a-b);

const middleIndex=Math.floor(sortArray58.length/2)

const median=sortArray58[middleIndex]

console.log(median)

// 59 - Convert this array [['a', 1], ['b', 2], ['c', 3]], into { a: 1, b: 2, c: 3 } using array method(s)

const array59=[['a', 1], ['b', 2], ['c', 3]];

console.log(Object.fromEntries(array59));

//60- Flatten and convert all letters to uppercase in one step using flatMap(). Here is input array: [['a', 'b'], ['c', 'd']].

const array60=[['a', 'b'], ['c', 'd']];

const flatandUpper=array60.flatMap(innerArray=>
  innerArray.map(item=>item.toUpperCase())
)

console.log(flatandUpper)



//61 - Count the occurrences of each fruit in this array: ['apple', 'banana', 'apple', 'mango', 'banana', 'banana']

const array61=['apple', 'banana', 'apple', 'mango', 'banana', 'banana']

const countfruitocc={};

for (let fruit of array61)
{
  countfruitocc[fruit]=(countfruitocc[fruit]||0)+1;
}

console.log(countfruitocc)


//62 - Extract  [‘b’, ‘c’, ‘d’] using slice() from this array: ['a', 'b', 'c', 'd', 'e']

const array62=['a', 'b', 'c', 'd', 'e']
const sliceArray=array62.slice(1,4);
console.log(sliceArray)

//63 - Sort the array [9, 3, 1, 6, 8] in ascending order using toSorted()

const array63=[9,3,1,6,8];

const sortedArray=array63.toSorted();
console.log(sortedArray)


// 64 - Reverse [1, 2, 3, 4, 5] using toReversed() and compare it with reverse()

const array64=[1,2,3,4,5];
const mutableArray=array64.reverse();
console.log(mutableArray)

const immutableArray=array64.toReversed();
console.log(immutableArray)

console.log(mutableArray===immutableArray)
console.log(mutableArray===array64)
console.log(array64===immutableArray)



//65 - Group the follwing array elements based on age(Adult vs Non-Adult):

const users = [
  { name: 'Alice', age: 55 },
  { name: 'Bob', age: 3 },
  { name: 'Charlie', age: 25 },
];

const groupByAge=Object.groupBy(users,({age})=>{
  return age>=18?"Adult":"Non-Adult";
})

console.log(groupByAge)

//66 - Find the longest word in this sentence using Array and Array methods: "40 Days of JavaScript by tapaScript is a powerful initiative".

const sentence = "40 Days of JavaScript by tapaScript is a powerful initiative";

const words=sentence.split(" ");

const largestWord=words.reduce((largest,current)=>{
  return current.length>largest.length?current:largest;
},'')

console.log(largestWord)

//67 - Find common elements between two arrays, [1, 2, 3, 4], [3, 4, 5, 6]

const array171=[1,2,3,4]
const array172=[3,4,5,6]

const findcommonnum=array171.filter(item=>array172.includes(item));
console.log(findcommonnum)









