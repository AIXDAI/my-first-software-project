
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const counter = document.getElementById("task-counter");



let tasks = [];

try {
  const savedData = localStorage.getItem("tasks");
  const parsedData = savedData ? JSON.parse(savedData) : [];

  if (Array.isArray(parsedData)) {
    tasks = parsedData;
  }
} catch (error) {
  console.error("Failed to load tasks:", error);
}


// Save tasks to browser storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Display all tasks
function renderTasks() {
  list.innerHTML = "";

  const remaining = tasks.filter(function(task) {
    return !task.completed;
  }).length;

  counter.textContent = remaining + " tasks remaining";

  tasks.forEach(function(task) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    const text = document.createElement("span");
    text.textContent = task.text;

    if (task.completed) {
      text.classList.add("completed");
    }

    checkbox.addEventListener("change", function() {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {
      tasks = tasks.filter(function(t) {
        return t.id !== task.id;
      });

      saveTasks();
      renderTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(deleteButton);

    list.appendChild(li);
  });
}

// Add a new task
form.addEventListener("submit", function(event) {
  event.preventDefault();

  const taskText = input.value.trim();

  if (taskText === "") {
    return;
  }

  const newTask = {
    id: crypto.randomUUID(),
    text: taskText,
    completed: false
  };

  tasks.push(newTask);

  saveTasks();
  renderTasks();

  input.value = "";
});

// Display saved tasks when the page loads
renderTasks();
