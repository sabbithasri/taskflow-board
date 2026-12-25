// =================================
// TASKFLOW - TASK MANAGEMENT SYSTEM
// =================================

// Get HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priority");

const todoList = document.getElementById("todoList");
const progressList = document.getElementById("progressList");
const doneList = document.getElementById("doneList");

const todoCount = document.getElementById("todoCount");
const progressCount = document.getElementById("progressCount");
const doneCount = document.getElementById("doneCount");

const filterButtons = document.querySelectorAll(".filter-btn");

// Load saved tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("taskflowTasks")) || [];

let currentFilter = "all";

// Save tasks
function saveTasks() {
  localStorage.setItem("taskflowTasks", JSON.stringify(tasks));
}

// Add a new task
taskForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (title === "") return;

  const newTask = {
    id: Date.now(),
    title: title,
    priority: priorityInput.value,
    status: "todo"
  };

  tasks.push(newTask);

  saveTasks();
  renderTasks();

  taskInput.value = "";
  priorityInput.value = "Medium";
});

// Edit task
function editTask(id) {
  const task = tasks.find(task => task.id === id);

  if (!task) return;

  const updatedTitle = prompt("Edit your task:", task.title);

  if (updatedTitle === null) return;

  if (updatedTitle.trim() === "") {
    alert("Task name cannot be empty!");
    return;
  }

  task.title = updatedTitle.trim();

  saveTasks();
  renderTasks();
}

// Delete task
function deleteTask(id) {
  const confirmDelete = confirm("Are you sure you want to delete this task?");

  if (!confirmDelete) return;

  tasks = tasks.filter(task => task.id !== id);

  saveTasks();
  renderTasks();
}

// Move task between columns
function updateStatus(id, status) {
  const task = tasks.find(task => task.id === id);

  if (!task) return;

  task.status = status;

  saveTasks();
  renderTasks();
}

// Filter tasks
filterButtons.forEach(button => {
  button.addEventListener("click", function() {
    currentFilter = this.dataset.filter;

    filterButtons.forEach(btn => btn.classList.remove("active"));

    this.classList.add("active");

    renderTasks();
  });
});

// Render task cards
function renderTasks() {

  todoList.innerHTML = "";
  progressList.innerHTML = "";
  doneList.innerHTML = "";

  let todo = 0;
  let progress = 0;
  let done = 0;

  tasks.forEach(task => {

    if (task.status === "todo") todo++;
    if (task.status === "progress") progress++;
    if (task.status === "done") done++;

    // Apply filters
    if (currentFilter === "active" && task.status === "done") return;
    if (currentFilter === "done" && task.status !== "done") return;

    const card = document.createElement("div");
    card.className = "task-card";

    const taskTitle = document.createElement("p");
    taskTitle.textContent = task.title;

    const priority = document.createElement("div");
    priority.className = "priority";
    priority.textContent = "Priority: " + task.priority;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    // Edit button
    const editButton = document.createElement("button");
    editButton.textContent = "✏️ Edit";
    editButton.addEventListener("click", () => editTask(task.id));

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "🗑️ Delete";
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    // Status button
    const statusButton = document.createElement("button");

    if (task.status === "todo") {
      statusButton.textContent = "▶ Start";
      statusButton.addEventListener("click", () => {
        updateStatus(task.id, "progress");
      });
    }

    else if (task.status === "progress") {
      statusButton.textContent = "✓ Complete";
      statusButton.addEventListener("click", () => {
        updateStatus(task.id, "done");
      });
    }

    else {
      statusButton.textContent = "↩ Reopen";
      statusButton.addEventListener("click", () => {
        updateStatus(task.id, "todo");
      });
    }

    actions.append(editButton, deleteButton, statusButton);

    card.append(taskTitle, priority, actions);

    // Place task in correct column
    if (task.status === "todo") {
      todoList.appendChild(card);
    }

    else if (task.status === "progress") {
      progressList.appendChild(card);
    }

    else {
      doneList.appendChild(card);
    }

  });

  // Update task counts
  todoCount.textContent = todo;
  progressCount.textContent = progress;
  doneCount.textContent = done;

  // Empty messages
  if (todoList.children.length === 0) {
    todoList.innerHTML = '<div class="empty-message">No tasks here yet ✨</div>';
  }

  if (progressList.children.length === 0) {
    progressList.innerHTML = '<div class="empty-message">Nothing in progress 🚀</div>';
  }

  if (doneList.children.length === 0) {
    doneList.innerHTML = '<div class="empty-message">Complete your first task! 🎯</div>';
  }
}

// Theme toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {
  document.body.classList.toggle("light-mode");

  themeToggle.textContent =
    document.body.classList.contains("light-mode") ? "🌙" : "☀️";
});

// Initial display
renderTasks();
