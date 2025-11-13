let inputTodoName = document.querySelector("#todoName");
let todoAddButton = document.querySelector("#todoAddButton");
let todoClearButton = document.querySelector("#clearButton");
let todoList = document.querySelector(".list-group");
let todoListInStorage = [];

todoAddButton.addEventListener("click", addTodo);
localStorage.clear();

function checkStorage() {
  todoListInStorage = JSON.parse(localStorage.getItem("todos")) || [];
}
function addTodo() {
  const todoName = inputTodoName.value;
  addToUI(todoName);
  addToStorage(todoName);
  inputTodoName.value = "";
}

function addToUI(todoName) {
  const li = document.createElement("li");
  const a = document.createElement("a");
  const i = document.createElement("i");

  li.className = "list-group-item d-flex justify-content-between";
  li.textContent = todoName;
  a.href = "#";
  a.className = "delete-item";
  i.className = "fa fa-remove";

  a.appendChild(i);
  li.appendChild(a);

  todoList.appendChild(li);
}

function addToStorage(todoName) {
  checkStorage();
  todoListInStorage.push(todoName);
  localStorage.setItem("todos", JSON.stringify(todoListInStorage));
}
