// ===========================
//  LISTA DE TAREAS
// ===========================

// Referencias a elementos del DOM
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const taskList = document.getElementById('task-list');
const taskCounter = document.getElementById('task-counter');
const clearTasksBtn = document.getElementById('clear-tasks-btn');

// Array donde guardaremos las tareas en memoria
let tasks = [];

// ----- 1. Manejar envío del formulario (añadir tarea) -----
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = input.value;

    if (text===""){
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);

    input.value="";

    renderTasks();
})

// ----- 2. Renderizar todas las tareas en el DOM -----
function renderTasks() {
    taskList.innerHTML="";

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = "task-item";
        li.dataset.id = task.id;

        const leftDiv = document.createElement("div");
        leftDiv.className="task-left"

        const checkBox = document.createElement("input");
        checkBox.type="checkBox";
        checkBox.checked = task.completed;

        const p = document.createElement("p");
        p.className="task-text";
        p.textContent=task.text;

        if (task.completed) {
            p.classList.add("completed")
        }

        leftDiv.appendChild(checkBox);
        leftDiv.appendChild(p);

        const deleteButton = document.createElement("button");
        deleteButton.className="delete-btn";
        deleteButton.textContent="Borrar";

        li.appendChild(leftDiv);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    updateCounter();
}

// ----- 3. Contador de tareas -----
function updateCounter() {
    const total = tasks.length;
    const texto = total === 1 ? "1 tarea" : `${total} tareas`;
    taskCounter.textContent = texto;
}
// ----- 4. Manejar clicks en la lista (event delegation) -----
taskList.addEventListener("click", (event) => {
    const li = event.target.closest(".task-item");
    if (!li) return;

    const id = Number(li.dataset.id);

    if(event.target.type==="checkbox"){
        taskCompleted(id);
    }

    if(event.target.classList.contains("delete-btn")){
        deleteTask(id);
    }
});

// ----- 5. Marcar tarea como completada -----
function taskCompleted(id) {
    /* tasks.forEach((task) => {
        if(task.id===id){
            task.completed = !task.completed;
        }
    }) */

    tasks = tasks.map((task) => {
        if (task.id===id){
            return {
                ...task,
                completed: !task.completed
            }
        }
        return task;
    })

    renderTasks();
}

// ----- 6. Borrar tarea -----
function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    renderTasks();
}

// ----- 7. Borrar todas las tareas -----
clearTasksBtn.addEventListener("click", () => {
    if(tasks.length===0){
        return;
    }
    if (confirm("¿Borrar todas las tareas?")){
        tasks=[];
        renderTasks();
    }
});
