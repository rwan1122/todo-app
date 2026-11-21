import { initFilter } from './filter.js';
import { callAddTodo, deleteTask, toggleStatus } from './todos.js';
import { editTask } from './editTask.js';
import { clearCompletedTasks } from './clearCompleted.js';
import { initSort } from './sortTasks.js';
import { renderTodos } from './renderTodos.js';


renderTodos();
initFilter(renderTodos);
initSort(renderTodos)


const addBtn = document.querySelector('.addBtn');
addBtn.addEventListener('click' , () => {
  callAddTodo(renderTodos);
});


const taskInput = document.querySelector('.taskInput');
taskInput.addEventListener('keydown', (event) => {
  if(event.key === "Enter"){
    callAddTodo(renderTodos);
  }
});


const tasksContainer = document.querySelector('.tasksContainer');
tasksContainer.addEventListener('click', (event) => {
  const taskStatusBtn = event.target.closest('.taskStatusBtn');
  const delTaskBtn = event.target.closest('.delTaskBtn');
  const editTaskBtn = event.target.closest('.editTaskBtn');

  if(taskStatusBtn){
    toggleStatus(taskStatusBtn.dataset.taskId, renderTodos)
  };

  if(delTaskBtn){
    deleteTask(delTaskBtn.dataset.taskId, renderTodos)
  }

  if(editTaskBtn){
    editTask(editTaskBtn.dataset.taskId, renderTodos)
  }
});


const clearCompletedBtn = document.querySelector('.clearBtn');
clearCompletedBtn.addEventListener('click', () => {
  clearCompletedTasks(renderTodos)
});


