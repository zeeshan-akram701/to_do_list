
// const listitems=document.getElementById('todolist');

function addTask(){
    let input=document.getElementById("task").value.trim();
    if(input!==""){
        const listitems=document.getElementById("todolist");
        const li=document.createElement("li");
        
        //for text we need to create a span which hold the task and we 
        // show it on the screen 
        const span=document.createElement("span");
        span.textContent=input;

        const editButton=document.createElement("button");
        editButton.textContent="Edit";

        //call the arrow function when user click the edit button
        editButton.onclick=()=>editTask(span);


        const deleteButton=document.createElement("button");
        deleteButton.textContent="Delete";

        deleteButton.onclick=()=>deleteTask(li);

        //append the childs

        li.appendChild(span);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        //make the child li of the ul

        listitems.appendChild(li);

        //empty the input field .

         const int =document.getElementById("task");
        int.value="";
    }

    else{
        alert("...Enter the valid task...")
    }
}

function editTask(span){
    const newTask=prompt("enter the updated task:",span.textContent );

    // update the task if the input not null or invalid

    if(newTask!==null && newTask.trim()!==""){
        span.textContent=newTask.trim();
    }
}

function deleteTask(task){
     listitems=document.getElementById("todolist");
    listitems.removeChild(task);    
}