import { saveSortingOrder, loadSortingOrder } from "./storage.js";
import { isValidDateString } from "./dataValidation.js";

let order = loadSortingOrder() ?? "ascending";

export function initSort(renderTodos){
  renderActiveSortIcon();

  const ascDescOrderContainer = document.querySelector('.ascDescOrderContainer');
  ascDescOrderContainer.addEventListener("click", (event) => {
    const activeSortBtn = event.target.closest(".sortBtn");

    if(!activeSortBtn) return;
  
    document.querySelectorAll('.sortBtn').forEach((icon) => {
      icon.classList.remove('activeSortBtn');
    });
  
    activeSortBtn.classList.add('activeSortBtn');
  
    order = activeSortBtn.dataset.order;
    saveSortingOrder(order);
  
    renderTodos();
  });
};

function renderActiveSortIcon(){
  document.querySelectorAll(".sortBtn").forEach((btn) => {
    if(btn.dataset.order === order){
      btn.classList.add("activeSortBtn")
    }
  });
}

export function sortTasks(tasks){
  let sortedTasks = [...tasks];

  sortedTasks.sort((a, b) => compareFunction(a, b, order));

  return sortedTasks;
};

function compareFunction(a, b, order){
  const aHasValidDate = isValidDateString(a.createdAt);
  const bHasValidDate = isValidDateString(b.createdAt);

  if(!aHasValidDate && !bHasValidDate) return 0;
  if(!aHasValidDate && bHasValidDate) return 1;
  if(aHasValidDate && !bHasValidDate) return -1;

  if(order === "descending"){
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  }else{
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  }
};


