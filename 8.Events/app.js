function changeText() {
    document.querySelector('.h1').innerHTML = 'Updated by function';
    console.log(this);
}

function changeInnerText() {
    this.textContent = "updated";
}

function addButton(e) {
    let newButton = document.createElement("button");
    newButton.innerHTML = "New button";
    document.querySelector("body").appendChild(newButton);
    console.log(e.type);
    console.log(e.target);
}
// addEventListener() 
const button = document.querySelector(".changeInnerText");
button.addEventListener("click", addButton);


// * Mouse events 
//DOMContentLoaded
//load
//click
//dblclick
//mouseover
//mouseout
//mouseenter
//mouseleave


window.addEventListener("load", run); // * Should be window not document !

function run() {
    console.log("Page loaded");
}

function showEventType(e) {
    console.log(e.type);
}

const cardTitle = document.querySelectorAll(".card-title")[1];

// cardTitle.addEventListener("click", showEventType);
cardTitle.addEventListener("dblclick", showEventType);

// const cardBody = document.querySelectorAll(".card-body")[1];

//  cardBody.addEventListener("mouseover",showEventType);
//  cardBody.addEventListener("mouseout",showEventType);

// cardBody.addEventListener("mouseenter",run);
// cardBody.addEventListener("mouseleave",run);

// * Difference between mouseover and mouseenter(likewise mouseout and mouse leave)
// * is mouseover(and mouseout) is not activated in child elements

// * Keyboard Events

// keypress - active in letters and numbers on keyboard
// keyup - active in all buttons
// keydown - active when you left the button

// document.addEventListener("keypress", function(e){
//     console.log(e.key);
// });

// document.addEventListener("keydown", function (e) {
//     if (e.key == "F8") {

//         console.log("Refresh is disabled");
//     }
//     e.preventDefault();
//     console.log(e.key);
// });

// document.addEventListener("keyup", function(e){
//     console.log(e.key);
// });

let input = document.querySelector("#todoName");
let title = document.querySelectorAll(".card-title")[0];

console.log(title);

input.addEventListener("keyup", e => {
    
    if (e.key == "Enter") {
        title.textContent = e.target.value;
    }

});

// * Input events

//focus
//blur
//copy
//paste
//cut
//select

let input1 = document.querySelector("#todoSearch");

function run(e) {
    console.log(e.type);
}

input1.addEventListener("focus", run);
input1.addEventListener("blur", run);
input1.addEventListener("copy", run);
input1.addEventListener("paste", run);
input1.addEventListener("cut", run);
input1.addEventListener("select", run);





