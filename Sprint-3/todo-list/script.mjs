
import * as Todos from "./todos.mjs";

const todos = [];

const todoListEl = document.getElementById("todo-list");

const todoListItemTemplate =
  document.getElementById("todo-item-template").content.firstElementChild;

// Set up event listeners
window.addEventListener("load", () => {
  document.getElementById("add-task-btn")
    .addEventListener("click", addNewTodo);

  document.getElementById("delete-completed")
    .addEventListener("click", deleteCompletedTasks);

  // Sample tasks
  Todos.addTask(todos, "Wash the dishes", false);
  Todos.addTask(todos, "Do the shopping", true);

  render();
});

// Add a new task
function addNewTodo() {
  const taskInput = document.getElementById("new-task-input");
  const deadlineInput = document.getElementById("new-task-deadline");

  const task = taskInput.value.trim();
  const deadline = deadlineInput ? deadlineInput.value || null : null;

  if (task) {
    Todos.addTask(todos, task, false, deadline);
    taskInput.value = "";

    if (deadlineInput) {
      deadlineInput.value = "";
    }

    render();
  }
}

// Delete all completed tasks
function deleteCompletedTasks() {
  Todos.deleteCompleted(todos);
  render();
}

// Render all tasks
function render() {
  todoListEl.innerHTML = "";

  todos.forEach((todo, index) => {
    const todoListItem = createListItem(todo, index);
    todoListEl.append(todoListItem);
  });
}

// Create a list item
function createListItem(todo, index) {
  const li = todoListItemTemplate.cloneNode(true);

  li.querySelector(".description").textContent = todo.task;

  // Display deadline if available
  const deadlineElement = li.querySelector(".deadline");

  if (deadlineElement) {
    deadlineElement.textContent = todo.deadline
      ? `Deadline: ${todo.deadline}`
      : "";
  }

  if (todo.completed) {
    li.classList.add("completed");
  }

  // Toggle completed status
  li.querySelector(".complete-btn").addEventListener("click", () => {
    Todos.toggleCompletedOnTask(todos, index);
    render();
  });

  // Delete individual task
  li.querySelector(".delete-btn").addEventListener("click", () => {
    Todos.deleteTask(todos, index);
    render();
  });

  return li;
}
