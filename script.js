let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const colors = ["#FFEB3B","#FFCDD2","#C8E6C9","#BBDEFB","#E1BEE7"];

displayTasks();

if(Notification.permission !== "granted"){
Notification.requestPermission();
}

function addTask(){

let text = document.getElementById("taskInput").value;
let time = document.getElementById("taskTime").value;

if(text === ""){
alert("Please enter a task");
return;
}

let task = {
text:text,
time:time,
color:colors[Math.floor(Math.random()*colors.length)]
};

tasks.push(task);

localStorage.setItem("tasks",JSON.stringify(tasks));

displayTasks();

document.getElementById("taskInput").value="";
}

function displayTasks(){

let board = document.getElementById("board");

board.innerHTML="";

tasks.forEach((task,index)=>{

let note = document.createElement("div");

note.className="note";

note.style.background = task.color;

note.innerHTML = `
<span class="delete" onclick="deleteTask(${index})">X</span>
<h3>${task.text}</h3>
<p>${task.time}</p>
`;

board.appendChild(note);

});

}

function deleteTask(index){

tasks.splice(index,1);

localStorage.setItem("tasks",JSON.stringify(tasks));

displayTasks();
}

setInterval(checkReminder,60000);

function checkReminder(){

let now = new Date().toISOString().slice(0,16);

tasks.forEach(task =>{

if(task.time === now){

new Notification("Task Reminder 🔔",{
body: task.text
});

}

});

}