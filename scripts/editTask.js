import { saveTodos } from "./storage.js";
import { todos } from "./todos.js";

const popupContainer = document.querySelector('.popupContainer');
const savePopup = document.querySelector('.savePopup');
const cancelPopup = document.querySelector('.cancelPopup');
const popupTaskName = document.getElementById('popupTaskName');
const closeIconContainer = document.querySelector('.closeIconContainer');
let editingTaskId = null;
let onTaskUpdated = null;

export function editTask(taskId, renderTodos){
  const todo = todos.find((todoItem) => todoItem.id === taskId);
  if(!todo) return;

  editingTaskId = taskId;
  onTaskUpdated = renderTodos;

  popupTaskName.value = todo.text;
  popupContainer.showModal();
}

function saveEditedTask() {
  if(editingTaskId === null) return;

  const newText = popupTaskName.value.trim();
  if(newText === ''){
    alert('The task should have a name')
    return;
  } 

  const todo = todos.find((todoItem) => todoItem.id === editingTaskId);
  if(!todo) return;

  if(todo.text !== newText){
    todo.text = newText;
    todo.updatedAt = new Date().toISOString();
  }

  saveTodos(todos);
  if(onTaskUpdated){
    onTaskUpdated();
  }
  popupContainer.close();
}

savePopup.addEventListener("click", (event) => {
  event.preventDefault();
  saveEditedTask();
});

popupTaskName.addEventListener("keydown", (event) => {
  if(event.key === "Enter"){
    event.preventDefault();
    saveEditedTask();
  }
})

cancelPopup.addEventListener('click', (event) => {
  event.preventDefault();
  popupContainer.close();
});

closeIconContainer.addEventListener('click', (event) => {
  const closeIcon = event.target.closest('.closeIcon');
  if(closeIcon){
    popupContainer.close();
  }
})

popupContainer.addEventListener('close', () => {
  popupTaskName.value = '';
  editingTaskId = null;
  onTaskUpdated = null;
});