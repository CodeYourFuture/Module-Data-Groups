/*
  A ToDo List (todos) is expected to be represented as an array of objects in
  the following manner:

  [
    { task: "Description of task 1", completed: false},
    { task: "Description of task 2", completed: true}
  ]
*/


// Add a new task
export function addTask(todos, task, completed = false, deadline = null) {
  todos.push({
    task,
    completed,
    deadline
  });
}

// Delete an individual task
export function deleteTask(todos, taskIndex) {
  if (taskIndex >= 0 && taskIndex < todos.length) {
    todos.splice(taskIndex, 1);
  }
}

// Toggle completed status
export function toggleCompletedOnTask(todos, taskIndex) {
  if (taskIndex >= 0 && taskIndex < todos.length) {
    todos[taskIndex].completed = !todos[taskIndex].completed;
  }
}

// Delete all completed tasks
export function deleteCompleted(todos) {
  for (let i = todos.length - 1; i >= 0; i--) {
    if (todos[i].completed === true) {
      todos.splice(i, 1);
    }
  }
}

