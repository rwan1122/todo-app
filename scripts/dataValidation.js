export function isValidTodo(todo){
  if(typeof(todo) === "object" && todo !== null && !Array.isArray(todo)){
    if(
      typeof(todo.id) !== "string" 
      || todo.id.trim() === '' 
      || typeof(todo.text) !== "string"
      || todo.text.trim() === '' 
      || typeof(todo.completed) !== "boolean"
    ) return false;

    return true;
  }

  return false;
}

export function isValidDateString(value){
  if(typeof(value) === "string" 
  && value.trim() !== '' 
  && !Number.isNaN(new Date(value).getTime())){
    return true;
  }

  return false;
}