// Javascript syncronas by default

console.log("start")

setTimeout(()=>{
    console.log("Waiting Done")
},2000)

console.log("End")

//Callback

function greet(name,callback){
    console.log(`Hi ${name}`)
    setTimeout(()=>{
     callback();
     },2000)
    console.log("I'm still hanging here")
}

function sayBye(){
    console.log("Bye")
}

greet('Isha',sayBye)