// * Iterating through elements

// ? Parent to child

let firstLink = document.querySelector(".firstLink");
let linkList = document.querySelectorAll(".index");
let card = document.querySelector(".container");
console.log(firstLink);

let value = card;
value = card.children[0];
value = card.children[card.children.length - 1]; // last child
card.children[1].textContent = "SeconD";

let arrayLinkList = Array.from(linkList);

console.log(value);
arrayLinkList.forEach((e, index) => console.log("Element " + (index + 1) + ": " + e));

// ? Child to parent

let parentE = firstLink.parentElement;
// parentE.style.position = "absolute";
// parentE.style.top = "20px";
console.log(parentE);

// ? Child to child

let sibling = firstLink.nextElementSibling.previousElementSibling;
console.log(sibling);



// * Creating Element

let link1 = document.createElement("a");
let link2 = document.createElement("a");

link1.href = "index2.html";
link1.classList = "index thirdLink";
link1.innerHTML = "Third";

link2.href = "index2.html";
link2.innerHTML = "Fourth";
link2.classList = "index fourthLink";

console.log(link1);

let cart = document.querySelector(".container");
cart.appendChild(link1);
cart.appendChild(link2);

// * Removing element

let todoList = document.querySelectorAll(".index");
let fourthLink = document.querySelector(".fourthLink");

todoList[2].remove(); // or 
// thirgLink.remove();

cart.removeChild(fourthLink);


// * Replacing elements
firstLink = document.querySelector(".firstLink");
let updateLink = document.createElement("a");
updateLink.href = "index.html";
updateLink.className = "index updateLink";
updateLink.innerHTML = "UFirst";


cart.replaceChild(updateLink, firstLink);



