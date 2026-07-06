const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const total = document.getElementById("total");
const completed = document.getElementById("completed");
const pending = document.getElementById("pending");

const filterBtns = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    total.textContent = tasks.length;

    const completedTasks = tasks.filter(task => task.completed);

    completed.textContent = completedTasks.length;

    pending.textContent = tasks.length - completedTasks.length;
}

function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const taskDiv = document.createElement("div");

        taskDiv.className = task.completed ? "task completed" : "task";

        taskDiv.innerHTML = `

            <div class="task-info">

                <h3>${task.title}</h3>

                <span>${task.category}</span>

            </div>

            <div class="task-actions">

                <button class="complete-btn" onclick="toggleTask(${task.id})">

                    <i class="fa-solid fa-check"></i>

                </button>

                <button class="delete-btn" onclick="deleteTask(${task.id})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>

        `;

        taskList.appendChild(taskDiv);

    });

    updateStats();
}

addTask.addEventListener("click", () => {

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        id: Date.now(),
        title: title,
        category: category.value,
        completed: false
    });

    saveTasks();

    displayTasks();

    taskInput.value = "";

});

function toggleTask(id){

    tasks = tasks.map(task => {

        if(task.id === id){

            task.completed = !task.completed;

        }

        return task;

    });

    saveTasks();

    displayTasks();

}

function deleteTask(id){

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    displayTasks();

}

filterBtns.forEach(button=>{

    button.addEventListener("click",()=>{

        filterBtns.forEach(btn=>btn.classList.remove("active"));

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayTasks();

    });

});

displayTasks();