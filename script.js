
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const taskText = input.value.trim();

  if (taskText === "") {
    return;
  }

  // Create a task element
  const task = document.createElement("li");

  // Create the checkbox
const checkbox = document.createElement("input");
checkbox.type = "checkbox";

checkbox.addEventListener("change", function() {
  text.classList.toggle("completed", checkbox.checked);
});

  // Create the task text
  const text = document.createElement("span");
  text.textContent = taskText;

  // Create the delete button
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";

  // Add click event to the delete button
  deleteButton.addEventListener("click", function() {
    task.remove();
  });

  // Add text and button to the task
  
task.appendChild(checkbox);
task.appendChild(text);
task.appendChild(deleteButton);


  // Add task to the list
  list.appendChild(task);

  // Clear the input
  input.value = "";
});
