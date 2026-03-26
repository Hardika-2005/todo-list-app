function addTask(){

let taskInput = document.getElementById("taskInput");
let dueDate = document.getElementById("dueDate").value;
let priority = document.getElementById("priority").value;

let task = taskInput.value;

if(task === ""){
alert("Please enter a task");
return;
}

let taskObj = {
text: task,
date: dueDate,
priority: priority,
completed: false
};

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.push(taskObj);

localStorage.setItem("tasks", JSON.stringify(tasks));

showTasks();

taskInput.value = "";
}

function showTasks(){

let taskList = document.getElementById("taskList");
taskList.innerHTML = "";

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach((task, index) => {

let li = document.createElement("li");

li.classList.add(task.priority.toLowerCase());

let span = document.createElement("span");
span.textContent = task.text + " (" + task.date + ")";

if(task.completed){
span.style.textDecoration = "line-through";
}

span.onclick = function(){
tasks[index].completed = !tasks[index].completed;
localStorage.setItem("tasks", JSON.stringify(tasks));
showTasks();
};

let deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";

deleteBtn.onclick = function(){
tasks.splice(index,1);
localStorage.setItem("tasks", JSON.stringify(tasks));
showTasks();
};

li.appendChild(span);
li.appendChild(deleteBtn);

taskList.appendChild(li);

});

}

function toggleDarkMode(){
document.body.classList.toggle("dark");
}

showTasks();