console.log("Day-3")

//Odd or even 

let a =31;
console.log(a)
let result=(a%2==0)?"even":"odd";
console.log(result)

//Driving licence 

let age=23;
console.log("My age",age);
let eligible=(age>=18)?"Eligible for licence":"Not eligible";
console.log(eligible)

//CTC

let monthly_salary=12300

let annumal_salary=(monthly_salary*12)
console.log(annumal_salary)

let bonuspercent=20

let bonus=(annumal_salary*bonuspercent)/100
console.log(bonus)

let net_salary=annumal_salary+bonus
console.log(net_salary)

//Traffic Light
let color="Green"
let action=(color==="Red")?"stop":
            (color==="Green")?"Go":"Invalid Color";
console.log(action)



//Electricity Bill
let unit=8;
let unit_cost=150;
let monthly_charge=(unit*unit_cost);
console.log("Monthly ekectricity bill",monthly_charge);
let annumal_charge=(monthly_charge*12);
let discount=20;
let discountannual_charge=(annumal_charge*discount)/100;
console.log("Annual charge on discount",discountannual_charge)

//Leap Year  

let year=2024
let check_leapyear=((year%4===0 && year%100 !==0) || year%400===0)?"Leap Year":"Not a leap Year"
console.log(check_leapyear);


//max of three number
let p=12;
let q=14;
let r=19;
let max;
if(p>r && p>q){
    max=p
}
else if(q>r && p>q){
    max=p
}
else{
    max=r
}
console.log("max",max)





//Bitwise shift
let count=5
let doublecount= count<<1;
console.log(doublecount)


