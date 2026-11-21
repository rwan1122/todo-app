import { isValidTodo } from "./dataValidation.js";

const TODOS_STORAGE_KEY = "todo-app-todos";
const FILTER_STORAGE_KEY = "current-filter";
const ORDER_STORAGE_KEY = "sorting-order";


export function saveTodos(todos){
  localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos));
};

export function loadTodos(){
  try{
    const storedTodos = localStorage.getItem(TODOS_STORAGE_KEY);
  
    if(storedTodos === null){return []};

    const parsedTodos = JSON.parse(storedTodos);

    return Array.isArray(parsedTodos)? parsedTodos.filter(isValidTodo) : [];
  }
  catch(error){
    return [];
  }
};








export function saveCurrentFilter(filter){
  localStorage.setItem(FILTER_STORAGE_KEY, filter);
}

export function loadCurrentFilter(){
  return localStorage.getItem(FILTER_STORAGE_KEY) ?? "all";
}



export function saveSortingOrder(order){
  localStorage.setItem(ORDER_STORAGE_KEY, order);
}

export function loadSortingOrder(){
  return localStorage.getItem(ORDER_STORAGE_KEY) ?? "ascending";
}
