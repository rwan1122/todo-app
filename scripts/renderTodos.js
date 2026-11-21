import { getFilteredTodos } from './filter.js';
import { todos } from './todos.js';
import { renderCounter } from './counter.js';
import { sortTasks } from './sortTasks.js';
import { isValidDateString } from './dataValidation.js';


const clearCompletedBtn = document.querySelector('.clearBtn');
const tasksContainer = document.querySelector('.tasksContainer');

export function renderTodos(){
  renderCounter();
  clearCompletedBtn.disabled = !todos.some((todo) => todo.completed);

  const { currentFilter, visibleTodos } = getFilteredTodos();

  tasksContainer.innerHTML = '';
  if(visibleTodos.length === 0){
    const noTaskText = document.createElement('p');
    noTaskText.className = 'noTaskText';
  
    if(todos.length === 0){
      noTaskText.textContent = 'No tasks yet! Add your first task.';
    }else if(currentFilter === 'completed'){
      noTaskText.textContent = "No completed tasks yet!";
    }else if(currentFilter === 'pending'){
      noTaskText.textContent = "No pending tasks! All done.";
    }

    tasksContainer.append(noTaskText);
    return;
  };


  const tasksList = document.createElement("ul");
  tasksList.className = "tasksList";

  const sortedTodos = sortTasks(visibleTodos);

  const testTodos = [
  {
    id: "test-1",
    text: "Same creation and update date",
    completed: false,
    createdAt: "2026-11-20T10:00:00.000Z",
    updatedAt: "2026-11-20T10:00:00.000Z",
  },
  {
    id: "test-2",
    text: "Valid edit date",
    completed: false,
    createdAt: "2026-11-20T10:00:00.000Z",
    updatedAt: "2026-11-21T12:00:00.000Z",
  },
  {
    id: "test-3",
    text: "Missing update date",
    completed: false,
    createdAt: "2026-11-20T10:00:00.000Z",
  },
  {
    id: "test-4",
    text: "Invalid update date",
    completed: false,
    createdAt: "2026-11-20T10:00:00.000Z",
    updatedAt: "banana",
  },
  {
    id: "test-5",
    text: "Invalid creation date with valid update date",
    completed: false,
    createdAt: "banana",
    updatedAt: "2026-11-21T12:00:00.000Z",
  },
];
  
  sortedTodos.forEach((todoItem) => {
    const li = document.createElement("li");
    li.className = "taskItem";

    // upper container
    const taskUpperContainer = document.createElement('div');
    taskUpperContainer.className = 'taskUpperContainer';

    // left side
    const taskLeftSide = document.createElement("div");
    taskLeftSide.className = "taskLeftSide";

    const taskStatusBtn = document.createElement('button');
    taskStatusBtn.className = 'taskStatusBtn';
    taskStatusBtn.dataset.taskId = todoItem.id;

    const taskStatusIcon = document.createElement('i');
    taskStatusIcon.className = `taskStatusIcon fa-regular ${todoItem.completed? 'fa-square-check': 'fa-square'}`;

    taskStatusBtn.appendChild(taskStatusIcon);

    const taskName = document.createElement('p');
    taskName.className = 'taskName';
    taskName.textContent = todoItem.text;

    taskLeftSide.append(taskStatusBtn, taskName);

    // right side
    const taskRightSide = document.createElement('div');
    taskRightSide.className = 'taskRightSide';

    const delTaskBtn = document.createElement('button');
    delTaskBtn.type = 'button';
    delTaskBtn.className = 'delTaskBtn';
    delTaskBtn.dataset.taskId = todoItem.id;
    
    const delIcon = document.createElement('i');
    delIcon.className = 'delIcon fa-solid fa-trash-can';

    delTaskBtn.appendChild(delIcon);

    const editTaskBtn = document.createElement('button');
    editTaskBtn.type = 'button';
    editTaskBtn.className = 'editTaskBtn';
    editTaskBtn.dataset.taskId = todoItem.id;

    const editIcon = document.createElement('i');
    editIcon.className = 'editIcon fa-regular fa-pen-to-square';

    editTaskBtn.appendChild(editIcon);

    taskRightSide.append(editTaskBtn, delTaskBtn);

    taskUpperContainer.append(taskLeftSide, taskRightSide);


    // lower container
    const taskLowerContainer = document.createElement('div');
    taskLowerContainer.className = 'taskLowerConaier';

    const taskDate = document.createElement('p');
    taskDate.className = 'taskDate';
    taskDate.textContent = isValidDateString(todoItem.createdAt) 
    ? formateDate(todoItem.createdAt) 
    : "Date Unavailable";

    const updatedTaskDate = document.createElement('p');
    updatedTaskDate.className = "updatedTaskDate";
    const hasBeenEdited = todoItem.updatedAt && todoItem.updatedAt !== todoItem.createdAt;

    updatedTaskDate.textContent = !hasBeenEdited
      ? "" 
      : isValidDateString(todoItem.updatedAt) 
      ? `Edited at: ${formateDate(todoItem.updatedAt)}`
      : "Edited at: Date Unavailable";

    taskLowerContainer.append(taskDate, updatedTaskDate);

    
    li.append(taskUpperContainer, taskLowerContainer);
    tasksList.appendChild(li);
  });

  tasksContainer.appendChild(tasksList);
};

function formateDate(dateString){
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short"
  });
};