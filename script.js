// ===== SELECT HTML ELEMENTS =====

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const filterButtons = document.querySelectorAll(".filter-btn");


// ===== LOAD SAVED TASKS =====

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


// ===== SAVE TASKS =====

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// ===== DISPLAY TASKS =====

function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "completed") {
            return task.completed;
        }

        if (currentFilter === "pending") {
            return !task.completed;
        }

        return true;

    });


    // EMPTY MESSAGE

    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <div class="empty-state">
                <span>📝</span>
                <h3>No tasks here!</h3>
                <p>Add a task to get started.</p>
            </div>
        `;

    }


    // CREATE TASK CARDS

    filteredTasks.forEach(function(task) {

        const taskCard = document.createElement("div");

        taskCard.className = "task-card";

        taskCard.innerHTML = `

            <div class="task-info">

                <input 
                    type="checkbox"
                    class="complete-checkbox"
                    ${task.completed ? "checked" : ""}
                >

                <span class="${task.completed ? "completed" : ""}">
                    ${escapeHTML(task.text)}
                </span>

            </div>

            <button class="delete-btn">Delete</button>

        `;


        // COMPLETE TASK

        const checkbox = taskCard.querySelector(".complete-checkbox");

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();
            displayTasks();

        });


        // DELETE TASK

        const deleteButton = taskCard.querySelector(".delete-btn");

        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();

        });


        taskList.appendChild(taskCard);

    });


    updateSummary();

}


// ===== UPDATE TASK COUNTS =====

function updateSummary() {

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = tasks.filter(function(task) {
        return task.completed;
    }).length;

    pendingTasks.textContent = tasks.filter(function(task) {
        return !task.completed;
    }).length;

}


// ===== ADD NEW TASK =====

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }


    const newTask = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    displayTasks();

});


// ===== FILTER TASKS =====

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();

    });

});


// ===== PREVENT HTML INJECTION =====

function escapeHTML(text) {

    return text.replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


// ===== INITIAL DISPLAY =====

displayTasks();