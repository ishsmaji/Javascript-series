function addTask()
{
    const taskInput=document.getElementById('taskInput')
    const tasklist=document.getElementById('taskList')

    const task=taskInput.value;

    if(task.trim()==="") return ;

    const li=document.createElement('li')
    li.innerText=task;

    const editBtn=document.createElement('button')
    editBtn.innerText="🖋️"
    editBtn.style.marginLeft="5px"
    editBtn.onclick=function(){
       
    }
    li.appendChild(editBtn)

    const completeBtn=document.createElement('button')
    completeBtn.innerText="✔️"
    completeBtn.style.marginLeft="5px"
    completeBtn.onclick=function(){
        li.classList.toggle("completed")
    }
    li.appendChild(completeBtn)

    const deleteBtn=document.createElement('button')
    deleteBtn.innerText="❌"
    deleteBtn.style.marginLeft="5px"
    deleteBtn.onclick=function(){
        li.remove()
    }
    li.appendChild(deleteBtn)

    tasklist.appendChild(li);

    taskInput.value="";
}


function filterTasks()
{
    const userinput=document.getElementById('searchInput')
    const search=userinput.value.toLowerCase();
    const tasks=document.querySelectorAll('#taskList li')

    tasks.forEach((task)=>{
        const text=task.innerText.toLowerCase();
        if (text.includes(search)) {
            task.style.display = "list-item";
        } else {
            task.style.display = "none";
        }
    });


}