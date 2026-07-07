console.log("Day-5")

// A for loop is best when we know excatly how many times we need to run a block of code 
let count=0;
for(let i=0;i<100;i++)
{ 
    count+=i;
}
console.log("Sum",count)

let str="javascript"
for(let i=0;i<str.length;i++)
{
    console.log(str.charAt(i));
}

//break 

for(let i=0;i<5;i++)
{
    if(i===3) break;
    console.log(i) 
}

//continue

for(let i=0;i<5;i++)
{
    if(i===3) continue;
    console.log(i)
}

//while

let whilenum=0;
while(whilenum!=10)
{
    console.log(whilenum)
    whilenum++;
}

//dowhile

let dowhilenum=0;
do{
    console.log(dowhilenum)
    dowhilenum++;
}while(dowhilenum != 10);


//Generate a Pyramid Pattern using Nested Loop as it is shown below:

let rows = 5; 

for (let i = 1; i <= rows; i++) {
    let pattern = "";
    for (let j = 1; j <= i; j++) {
        pattern += "* ";
    }
    console.log(pattern);
}

//2-Craete Multiplication Table (Using for loop)
let number =3;
for(let i=1;i<=10;i++)
{
    console.log(number+"*"+i+"="+number*i)
}

//3- Find the summation of all odd numbers between 1 to 500 and print them on the console log.

let add=0;
for(let i=2;i<=300;i++)
{
    if(i%2!=0)
    {
      add+=i;
    }
    console.log(add)
}

//4- Skipping Multiples of 3
for(let i=1;i<=20;i++)
{
    if(i%3!=0)
    {
        console.log(i)
    }

}

//5-Reverse Digits of a Number (Using while loop)

let num=6789;
let rev=0;
let rem;

while(num!=0)
{
  rem=num%10;
  rev=rev*10+rem;
  num=Math.floor(num/10);
}

console.log(rev)


//. Write your understanding on the difefrences between for, while, and do-while loop. Create their flow charts.

//for
/*
Start
  ↓
Initialize (i = 1)
  ↓
Condition (i <= 5?)
  ↓ Yes
Execute Body
  ↓
Update (i++)
  ↓
Back to Condition
  ↓ No
End

*/


//while
/*
Start
  ↓
Condition (i <= 5?)
  ↓ Yes
Execute Body
  ↓
Update (i++)
  ↓
Back to Condition
  ↓ No
End

*/

//do-while

/*
Start
  ↓
Execute Body
  ↓
Update (i++)
  ↓
Condition (i <= 5?)
  ↓ Yes ──→ Back to Body
  ↓ No
End
*/


