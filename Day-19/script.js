console.log("Event inJS")

//Event - An event is just a signal that something happened in the browser

//Event handeling in Markup

function handleClick(greeting)
{
    console.log(`${greeting} from JS`)
}

//Event handeling with script 

const secondBtn=document.getElementById('myBtn2')

secondBtn.onclick=function()
{
    console.log("Click me")
}

secondBtn.onclick=()=>{
    handleClick("Hola")
}


//addEventListener and removeEventListener

const countBtn=document.getElementById('countBtn')

let counter=0;

function handelCount(){
    console.log(counter)
    counter++;
}

const greetMe=function(){
    console.log("Hello")
}

countBtn.addEventListener("click",handelCount)
countBtn.addEventListener("click",greetMe)

//countBtn.removeEventListener("click",handelCount)


//DOM Content Loaded 

//Will never run
document.onDOMContentLoaded=function()
{
    console.log("DOM Loaded")

}

//will run

document.addEventListener("DOMContentLoaded",function(){
    console.log("DOM Loaded")
})

//Event Object

const imputElm=document.getElementById('search-id')

function handelChange(event)
{
   console.log(event)
   console.log("Traget", event.target)
   console.log("Traget Name", event.target.name)
   console.log("Traget value", event.target.value)
   console.log("Event Type", event.type)
   console.log("Current Traget", event.currentTarget)
   console.log("This", this)

}

imputElm.addEventListener("change",handelChange)