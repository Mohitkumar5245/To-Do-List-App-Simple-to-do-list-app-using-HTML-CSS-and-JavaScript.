const STORAGE_KEY = "todo_tasks_v1";
const addForm = document.getElementById("addForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const counts = document.getElementById("counts");
const clearCompletedBtn = document.getElementById("clearCompleted");

let tasks = [];

// Load tasks from local storage
function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  tasks = saved ? JSON.parse(saved) : [];
  render();
}

// Save to local storage
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Render the list
function render() {
  taskList.innerHTML = "";
  if (tasks.length === 0) {
    taskList.innerHTML = "<li style='color:gray;'>No tasks yet 📝</li>";
  } else {
    tasks.forEach(task => {
      const li = document.createElement("li");
      li.className = "task" + (task.completed ? " completed" : "");

      const checkbox = document.createElement("div");
      checkbox.className = "checkbox" + (task.completed ? " checked" : "");
      checkbox.addEventListener("click", () => toggleComplete(task.id));

      const title = document.createElement("div");
      title.className = "task-title";
      title.textContent = task.text;

      const del = document.createElement("button");
      del.className = "delete-btn";
      del.textContent = "✖";
      del.addEventListener("click", () => removeTask(task.id));

      li.appendChild(checkbox);
      li.appendChild(title);
      li.appendChild(del);
      taskList.appendChild(li);
    });
  }
  updateCounts();
}

function updateCounts() {
  const total = tasks.length;
  const remaining = tasks.filter(t => !t.completed).length;
  counts.textContent = `${remaining} / ${total} tasks`;
}

function addTask(text) {
  const newTask = {
    id: Date.now(),
    text: text.trim(),
    completed: false,
  };
  tasks.push(newTask);
  saveTasks();
  render();
}

function removeTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

function toggleComplete(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTasks();
  render();
}

function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  render();
}

// Event listeners
addForm.addEventListener("submit", e => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (text !== "") {
    addTask(text);
    taskInput.value = "";
  }
});

clearCompletedBtn.addEventListener("click", clearCompleted);

// Initialize
loadTasks();
