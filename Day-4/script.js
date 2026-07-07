let day = "Monday";

switch (day) {
   case "monday":
       console.log("It's the start of the week.");
       break;
   default:
       console.log("It's a normal day.");
}


//Cz Javascript is case sensitive

let amount=400
switch(true)
{
    case(amount%100===0):{
        console.log("Amount is valid");
        break;
    }
    default:{
        console.log("Amount is not valid");
    }
}

//Calculator

let num1=2,num2=3;
let operator="*";
let result;
switch(operator){
    case "+":{
        result=(num1+num2);
        console.log(result);
        break;
    }
    case "-":{
        result=(num1-num2);
        console.log(result);
        break;
    }
    case "*":{
        result=(num1*num2);
        console.log(result);
        break;
    }
    case "/":{
        result=(num1/num2);
        console.log(result);
        break;
    }
    default:{
        console.log("Invalid operator");
    }
}

//Movie Ticket

let age=30;
switch(true){
    case(age<18):{
        console.log("Ticket Price $3");
        break;
    }
    case(age>=18 && age<60 ):{
        console.log("Ticket Price $10");
        break;
    }
    case(age>=60):{
        console.log("Ticket Price $8");
        break;
    }
    default:{
        console.log("Invalid age");
    }
}


//Zodiac Sign

let birthMonth="August"

switch(true){
    case (birthMonth==="March" || birthMonth==="April"):
        {
            console.log("Aries");
            break;
        }
    case (birthMonth==="May" || birthMonth==="June"):
        {
            console.log("Taurus");
            break;
        }
    case (birthMonth==="July" || birthMonth==="August"):
        {
            console.log("Gemini");
            break;
        }
    default:
        {
            console.log("Invalid Month");
        }    
        
}


//6: Triangel

let a=5,b=5,c=4;

switch(true){
    case(a===b && b===c):
    {
        console.log("Eqilateral");
        break;
    }
    case(a===b || b===c || c===a):
    {
        console.log("Isosceles");
        break;
    }

    default:
        {
            console.log("Scalene")
        }
}



