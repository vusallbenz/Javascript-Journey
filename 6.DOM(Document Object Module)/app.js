// * DOM is designed for acceccsing all tags on webpage (html, head, body etc) - these are called element

let value = document.links.item(1).getAttribute("href");
console.log(value);

let value1 = document.links.item(0).classList[1];
console.log(value1);

value1 = document.forms;

// * Selectors - to select the element we need 
// * className(getElementByClassName), id(getElementById) or 
// * tagName(getElementsByTagName)

const button = document.getElementById("button");
console.log(button);
console.log(button.getAttribute("id"));
console.log(button.textContent);
console.log(button.innerHTML);
button.textContent = "<i>Aash</i>";
button.innerHTML = "<i>Aash</i>";

// * Better than above methods we got two m : querySelector and querySelectorAll

value = document.querySelector('a[href = "index3.html"]');
console.log(value);

value = document.querySelectorAll("a");
console.log(value[1]);

// * Style usage

let targetToBeRedesigned = document.querySelector(".firstLink");
console.log(targetToBeRedesigned);

targetToBeRedesigned.style.display = "inline-block";
targetToBeRedesigned.style.color = "green";
targetToBeRedesigned.style.textDecoration = "none";
targetToBeRedesigned.style.fontSize = "xx-large";
targetToBeRedesigned.style.fontWeight = "500";
targetToBeRedesigned.style.fontFamily = "Arias, Sans-serif";
targetToBeRedesigned.style.border = "solid green 3px";
targetToBeRedesigned.style.borderRadius = "4px";
targetToBeRedesigned.style.padding = "5px";
