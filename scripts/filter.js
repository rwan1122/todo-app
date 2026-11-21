import { todos } from "./todos.js";
import { saveCurrentFilter, loadCurrentFilter } from "./storage.js";

let currentFilter = getSavedFilter();

export function initFilter(renderTodos){
  const filterBtn = document.querySelector('.filterBtn');
  const filterOptionsContainer = document.querySelector('.filterOptionsContainer');

  filterBtn.addEventListener("click", () => {
    filterOptionsContainer.classList.toggle("visible");
  });

  document.addEventListener('click', (event) => {
    if(!filterBtn.contains(event.target) && !filterOptionsContainer.contains(event.target)){
      filterOptionsContainer.classList.remove("visible");
    }
  })

  const filterOptions = document.querySelector('.filterOptions');
  const chosenOption = document.querySelector('.chosenOption');
  chosenOption.textContent = currentFilter === 'pending'? 'Pending': currentFilter === 'completed'? 'Completed': 'All';
  
  filterOptions.addEventListener('click', (event) => {
    const option = event.target.closest('.filterOption');
    if(!option) return;

    currentFilter = option.dataset.filter;
    saveCurrentFilter(currentFilter);

    chosenOption.textContent = option.textContent.trim();
    filterOptionsContainer.classList.remove("visible")
    renderTodos();
  })

}


export function getFilteredTodos(){
  if(currentFilter === 'completed'){
    return {
      currentFilter,
      visibleTodos:todos.filter((todo) => todo.completed)
    };
  }

  if(currentFilter === 'pending'){
    return {currentFilter,
      visibleTodos:todos.filter((todo) => !todo.completed)
    }
  }

  return {
    currentFilter,
    visibleTodos:[...todos]
  };
}


export function getSavedFilter(){
  const savedFilter = loadCurrentFilter();
  const allowedFilters = ['all', 'pending', 'completed'];

  return(allowedFilters.includes(savedFilter) ? savedFilter: 'all');
}
