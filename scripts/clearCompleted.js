import { todos } from "./todos.js";
import { saveTodos } from "./storage.js";

export function clearCompletedTasks(renderTodos){
  for(let i = todos.length -1; i >= 0; i--){
    if(todos[i].completed){
      todos.splice(i, 1)
    }
  }

  saveTodos(todos);
  renderTodos();
}