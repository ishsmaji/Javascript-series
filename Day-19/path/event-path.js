console.log("Event Bubbling and Capturing")

/*

Event Bubbling (Default Behaviour) - The event start from the target elemnt 
and bubbles up through the parent element 

//The flow is : Chils => Parent => Grand Parent => Document

*/

document.getElementById('grandparent').addEventListener("click",()=>{
    console.log("Click Geand Parent")
})

document.getElementById('parent').addEventListener("click",()=>{
    console.log("Click  Parent")
})

document.getElementById('child').addEventListener("click",()=>{
    console.log("Click child")
})

/*

Capturing  : Event flows from the outmost and down to the target elemnt 
It happens  before the actual target handels the evnt

*/
document.getElementById('grandparent').addEventListener("click",()=>{
    console.log("Capture Geand Parent")
},true)

document.getElementById('parent').addEventListener("click",()=>{
    console.log("Capture  Parent")
},true)

document.getElementById('child').addEventListener("click",()=>{
    console.log("Capture child")
},true)


/*
Event Deligation : It is a technique where you add a single event listener 
to a parent element , instead of adding individual event listeners to all its children.

*/

document.getElementById('itemList').addEventListener('click',(event)=>{
    if(event.target.tagName === 'LI')
    {
        console.log(`You click on ${event.target.innerText}`)
    }
})


//Event stop propagation 

document.getElementById('father').addEventListener('click',(event)=>{
    console.log("Parent Click")
})

document.getElementById('son').addEventListener('click',(event)=>{
    event.stopPropagation()
    console.log("Child Click")
})
