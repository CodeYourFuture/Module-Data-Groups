// Store everything imported from './todos.mjs' module as properties of an object named Todos 
import * as Todos from "./todos.mjs";

// To store the todo tasks
const todos = [];

// Set up tasks to be performed once on page load
window.addEventListener("load", () => {
  document.getElementById("add-task-btn").addEventListener("click", addNewTodo);
  document.getElementById("delete-completed-btn").addEventListener("click", () => {
    Todos.deleteCompleted(todos);
    render();
  });

  // Populate sample data
  Todos.addTask(todos, "Wash the dishes", false); 
  Todos.addTask(todos, "Do the shopping", true);

  render();
});


// A callback that reads the task description from an input field and 
// append a new task to the todo list.
function addNewTodo() {
  const taskInput = document.getElementById("new-task-input");
  const deadlineInput = document.getElementById("deadline-input");
  const task = taskInput.value.trim();
  if (task) {
    Todos.addTask(todos, task, false, deadlineInput.value);
    render();
  }

  taskInput.value = "";
  deadlineInput.value = "";
}

// Note:
// - Store the reference to the <ul> element with id "todo-list" here
//   to avoid querying the DOM repeatedly inside render().
// - This variable is declared here to be close to the only function that uses it.
const todoListEl = document.getElementById("todo-list");

// Render the whole todo list
function render() {
  todoListEl.innerHTML = "";

  todos.forEach((todo, index) => {
    const todoListItem = createListItem(todo, index);
    todoListEl.append(todoListItem);
  });
}


// Note:
// - First child of #todo-item-template is a <li> element.
//   We will create each ToDo list item as a clone of this node.
// - This variable is declared here to be close to the only function that uses it.
const todoListItemTemplate = 
  document.getElementById("todo-item-template").content.firstElementChild;

// Create a <li> element for the given todo task
function createListItem(todo, index) {
  const li = todoListItemTemplate.cloneNode(true); // true => Do a deep copy of the node

  const description = li.querySelector(".description");
  description.textContent = todo.task;

  if (todo.deadline) {
    const remaining = getDaysRemaining(todo.deadline);
    const deadline = document.createElement("small");
    deadline.className = "deadline";
    deadline.textContent = formatDaysRemaining(remaining);
    deadline.title = `Deadline: ${formatDeadlineDate(todo.deadline)}`;
    description.append(document.createElement("br"), deadline);
  }

  if (todo.completed) {
    li.classList.add("completed");
  }

  li.querySelector('.complete-btn').addEventListener("click", () => {
    Todos.toggleCompletedOnTask(todos, index);
    render();
  });
    
  li.querySelector('.delete-btn').addEventListener("click", () => {
    Todos.deleteTask(todos, index);
    render();
  });

  return li;
}

function getDaysRemaining(deadline) {
  const [year, month, day] = deadline.split("-").map(Number);
  const deadlineTime = Date.UTC(year, month - 1, day);
  const today = new Date();
  const todayTime = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((deadlineTime - todayTime) / 86400000);
}

function formatDaysRemaining(daysRemaining) {
  if (daysRemaining === 0) return "Due today";
  if (daysRemaining === 1) return "Due in 1 day";
  if (daysRemaining > 1) return `Due in ${daysRemaining} days`;

  const overdueBy = Math.abs(daysRemaining);
  if (overdueBy === 1) return "Overdue by 1 day";
  return `Overdue by ${overdueBy} days`;
}

function formatDeadlineDate(deadline) {
  const [year, month, day] = deadline.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString();
}