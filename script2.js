const date = document.getElementById("date")
const todoInput = document.getElementById("todo")
const handburger = document.getElementById("menuBtn")
const sidebar = document.getElementById("sidebar")
const todoList = document.getElementById("todoList")
const allbtn = document.getElementById("all")
const pendingbtn = document.getElementById("pending")
const completebtn = document.getElementById("complete")
const filterText = document.getElementById("filter")
const addbtn=document.getElementById("addbtn")

// used for editing todo
let editingId = null
let editingText = ""

// for date change or save
let selectDate="dd/mm/yyyy"
const savedDate=localStorage.getItem("selectDate");
if(savedDate){
    selectDate=savedDate
}
date.value=selectDate

// creating a todo array
let todos = [];

try {
  const saved = localStorage.getItem("todos");
  if (saved) {
    todos = JSON.parse(saved);
  }
} catch (e) {
  console.error("Invalid todos in localStorage, resetting...", e);
  localStorage.removeItem("todos");
  todos = [];
}

const addTodo = () => {
    const task = todoInput.value.trim()
    if (task == "") return

    const newTodo = {
        id: Date.now(),
        text: task,
        status: "pending"
    }
    todos.push(newTodo)
    todoInput.value = ""
    saveTodos()
    renderTodos(todos)
}

addbtn.addEventListener("click",addTodo)


const renderTodos = (list) => {
    todoList.innerHTML = ""

    list.forEach(todo => {
        const li = document.createElement("li")

        const isCompleted = todo.status === "completed";

        li.className = `
                     flex justify-between items-center px-3 py-2 rounded-xl w-[900px] mx-auto
                     ${isCompleted ? "bg-green-400 opacity-60 " : "bg-gray-100"}
                    `;
        const isEditable = (editingId === todo.id)&&(!isCompleted)


        li.innerHTML = `
            <div class="flex items-center gap-3">
              <button onclick="markComplete(${todo.id})" class="h-5 w-5 rounded-full border ${todo.status==="completed" ? " bg-blue-500 border-blue-500" :"bg-white border-black"}"></button>
              ${isEditable ? `<input type="text"  class="border px-2 py-1 rounded w-64" value="${editingText}" oninput="handleEditInput(event)" onKeydown="handleEditkey(event,${todo.id})"/>` :
                `<span class="${todo.status === "completed" ? "line-through opacity-60 text-2xl" : "text-2xl"}">${todo.text}</span>`
            }
            </div>

            <div class="flex gap-4 ">
            ${isEditable ? `<button onclick="saveEdit(${todo.id})" class="text-white rounded-2xl bg-amber-600 p-3 border-black">Save</button>` : `<button onclick="startEdit(${todo.id})" class="text-white rounded-2xl bg-amber-600 p-3 border-black">Edit</button>`
            }
              <button onclick="deleteTodo(${todo.id})" class="text-red-500 rounded-2xl hover:bg-red-500 hover:text-white p-3">Delete</button>
            </div>
    `;
        todoList.appendChild(li)
    });
}

const markComplete = (id) => {
    todos = todos.map((todo) => {
        if (todo.id == id) {
            return { ...todo, status: "completed" }
        }
        return todo
    })
    saveTodos()
    renderTodos(todos);
};

const showPending = () => {
    const pendingTodos = todos.filter((todo) => todo.status === "pending")
    renderTodos(pendingTodos)
}

const showComplete = () => {
    const completeTodo = todos.filter((todo) => todo.status === "completed")
    renderTodos(completeTodo)
}
const deleteTodo = (id) => {
    todos = todos.filter((todo) => todo.id !== id)
    saveTodos()
    renderTodos(todos)
}

const startEdit = (id) => {
    const todo = todos.find((t) => t.id === id)
    if (!todo) return

    editingId = id;
    editingText = todo.text;
    renderTodos(todos);
}

const handleEditInput = (e) => {
    editingText = e.target.value;
}

const saveEdit = (id) => {

    const newText = editingText.trim()
    if (newText === "") return

    todos = todos.map((todo) => {
        if (todo.id === id) {
            return { ...todo, text: newText }
        }
        return todo;
    })

    editingId = null
    editingText = ""
    saveTodos()
    renderTodos(todos)
}

const handleEditkey = (e, id) => {
    if (e.key === "Enter") {
        saveEdit(id);
    }
}

handburger.addEventListener("click", () => {
    sidebar.classList.toggle("-translate-x-full")
})

const closeSideBar = () => {
    sidebar.classList.add("-translate-x-full")
}
allbtn.addEventListener("click", () => {
    filterText.textContent = "All"
    renderTodos(todos)
    closeSideBar()
})
pendingbtn.addEventListener("click", () => {
    filterText.textContent = "Pending"
    showPending()
    closeSideBar()
})
completebtn.addEventListener("click", () => {
    filterText.textContent = "Complete"
    showComplete()
    closeSideBar()
})

function saveTodos(){
  localStorage.setItem("todos",JSON.stringify(todos))
}
window.markComplete = markComplete;
window.deleteTodo = deleteTodo;
window.startEdit = startEdit;
window.saveEdit = saveEdit;
window.handleEditInput = handleEditInput;
window.handleEditkey = handleEditkey;

renderTodos(todos);

date.addEventListener("change",()=>{
   localStorage.setItem("selectDate",date.value)
})