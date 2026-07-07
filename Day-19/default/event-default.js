document.getElementById('websiteLink').addEventListener('click',(event)=>{
    event.preventDefault();
    console.log("Open a new website")
})

document.getElementById('loginForm').addEventListener('submit',(event)=>{
    event.preventDefault();
    console.log("Form Submit Successfully")
})