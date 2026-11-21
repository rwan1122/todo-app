import { todos } from "./todos.js";

const totalCounter = document.querySelector('.totalCounter');
const pendingCounter = document.querySelector('.pendingCounter');
const completedCounter = document.querySelector('.completedCounter');

export function renderCounter(){
  totalCounter.textContent = `Total: ${todos.length}`;

  pendingCounter.textContent = `Pending: ${(todos.filter((todoItem) => !todoItem.completed)).length}`;

  completedCounter.textContent = `Completed: ${(todos.filter((todoItem) => todoItem.completed)).length}`;
}