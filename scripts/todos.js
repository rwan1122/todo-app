import { saveTodos, loadTodos } from "./storage.js";

const taskInput = document.querySelector('.taskInput'); 

export let todos = loadTodos();

export function addTodo(text, renderTodos) {
  const now = new Date().toISOString();

  todos.push({
    id: crypto.randomUUID(),
    text,
    completed: false,
    createdAt: now,
    updatedAt: now,
  })

  saveTodos(todos);
  renderTodos();
};

export function callAddTodo(renderTodos){
  const text = taskInput.value.trim();

  if(text === ''){
    alert('There is no task to add');
  }else{
    addTodo(text, renderTodos);
    taskInput.value = '';
  }
}

export function deleteTask(taskId, renderTodos){
  todos = todos.filter((todoItem) => {
  return todoItem.id !== taskId
  })

  saveTodos(todos);
  renderTodos();
}

export function toggleStatus(taskId, renderTodos){
  const todo = todos.find((todoItem) => todoItem.id === taskId);

  if(!todo) return;

  todo.completed = !todo.completed;

  saveTodos(todos);
  renderTodos();
}

