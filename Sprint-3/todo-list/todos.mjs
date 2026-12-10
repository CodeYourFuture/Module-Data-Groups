/*
  A ToDo List (todos) is expected to be represented as an array of objects in 
  the following manner:

  [
    { task: "Description of task 1", completed: false},
    { task: "Description of task 2", completed: true}
  ]

*/

// Append a new task to todos[]
export function addTask(todos, task, completed = false, deadline = undefined) {
  // Accept a deadline as the third argument as a convenience.
  if (typeof completed === "string" && deadline === undefined) {
    deadline = completed;
    completed = false;
  }

  const todo = { task, completed };
  if (deadline) {
    todo.deadline = deadline;
  }
  todos.push(todo);
}

// Delete todos[taskIndex] if it exists
export function deleteTask(todos, taskIndex) {
  if (todos[taskIndex]) {
    todos.splice(taskIndex, 1);
  }
}

// Toggle the "completed" property of todos[taskIndex] if the task exists.
export function toggleCompletedOnTask(todos, taskIndex) {
  if (todos[taskIndex]) {
    todos[taskIndex].completed = !todos[taskIndex].completed;
  }
}

// Remove every completed task from the given ToDo list.
export function deleteCompleted(todos) {
  for (let index = todos.length - 1; index >= 0; index -= 1) {
    if (todos[index].completed) {
      todos.splice(index, 1);
    }
  }
}