
const todoInput=document.getElementById("todoInput")
const todoList=document.getElementById("todoList")

function addTodo(){
    const task=todoInput.value.trim()
    if(task==="") return;
    
    const li=document.createElement('li')
    li.className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded";

    
    li.innerHTML = `
  <span onclick="toggleDone(this)" class="cursor-pointer">${task}</span>
  <button onclick="deleteTodo(this)" class="text-red-500">X</button>
`;
    todoList.appendChild(li);
    todoInput.value='';  
    saveTodos()
}
function deleteTodo(button){
 button.parentElement.remove();
}

function toggleDone(task){
    task.classList.toggle("line-through");
    task.classList.toggle("text-gray-400")
}

todoInput.addEventListener("keydown",(e)=>{
   if(e.key=="Enter"){
    addTodo();
   }
})

function saveTodos() {
  localStorage.setItem("todos", todoList.innerHTML);
}

function loadTodos() {
  todoList.innerHTML = localStorage.getItem("todos") || "";
}

window.onload = loadTodos;