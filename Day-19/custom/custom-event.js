//Step - 1 : Create a Custom Event 

const myEvent=new CustomEvent("userLoggedIn",{
    detail:{
        userName:"Isha",
        role:"SDE"
    },
});

// Step -2 : Listen to the custom event 

document.addEventListener('userLoggedIn',(event)=>{
    console.log(`User login detected ${event.detail.userName}`)
})

//Step : Dispatch the custom event 

document.dispatchEvent(myEvent);


function loginUser(userName){
   const myevent = new CustomEvent('userLoggedIn',{
    detail:{userName},
   })
   document.dispatchEvent(myevent)
}

document.addEventListener('userLoggedIn',(e)=>{
    const user=e.detail.userName;
    document.getElementById('welcome').textContent=`welcome ${user}`
})