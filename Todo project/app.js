let inputPlace = document.querySelector("#todoName");
let addElementButton = document.querySelector("#todoAddButton");
let removeElementButton = document.querySelector(".delete-item");
let elementList = document.querySelector(".list-group");
let clearAllButton = document.querySelector("#clearButton");
let todoListInStorage = [];

appliement();

function appliement() {
    retriveFromStorage();
    addElementButton.addEventListener("click", addElement);
    elementList.addEventListener("click", deleteElement);
    clearAllButton.addEventListener("click", deleteAllElements);
}

function retriveFromStorage() {
    checkStorage();
    todoListInStorage.forEach(a => addToUI(a));
}

function checkStorage() {
    todoListInStorage = JSON.parse(localStorage.getItem("todos")) || [];
}

function addElement(e) {
    e.preventDefault();
    const todoName = inputPlace.value;
    addToUI(todoName);
    addToStorage(todoName);
    inputPlace.value = "";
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
    elementList.appendChild(li);
}

function addToStorage(todoName) {
    checkStorage();
    todoListInStorage.push(todoName);
    localStorage.setItem("todos", JSON.stringify(todoListInStorage));
}


function deleteElement(e){
    if (e.target.className === "fa fa-remove") { // Use '===' for comparison
        const todo = e.target.parentElement.parentElement;
        todo.remove();
        deleteElementFromStorage(todo.textContent);
    } else if (e) {
        console.error(e);
    }

}

function deleteElementFromStorage(todoName) {
    checkStorage();
    todoListInStorage.forEach((s, index) => {
        if(s === todoName){
            todoListInStorage.splice(index, 1);
        }
    })
    localStorage.setItem("todos", JSON.stringify(todoListInStorage));
}

function deleteAllElements(){
    Array.from(elementList.children).forEach( c => {
        c.remove();
        deleteElementFromStorage(c.textContent);
    });
}


