console.log("baba");

// document.writeln("A <br>"); writeln gedib

let a = 5;
let b = 2;

document.write(a + "" + b);

console.log("Ababab:", a + b);

console.clear();

console.log(window.document.location.host);

console.clear();

// alert("agilli ol");
const target = document.querySelector("button");
target.addEventListener("click", e => {
    alert("agilli ol");
});


// * Scope
/*
    -> Global 
    -> Function
    -> Block
*/

var g = 5; // global scope



function name() {
    var z = 0; // function scope
}

// console.log(z); - error

function example() {
    while (g > 0) {
        console.log(g); // block scope 
        g--;
    }
}
example();


function greet(act) {
    let s;
    if (act == true) {
        s = "aaa";
    }

    console.log(s);
}

greet(true);


let us = {
    username: "a",
}

class User {
    username;

    constructor(username) {
        this.username = username;
    }

    toString() {
        return this.username;
    }
}

let user = new User("Vusal");
console.log(typeof user.toString());


let fBadimcan = printBadimcan =>
    console.log("badimcan");

fBadimcan();


// let ulut = prompt("taxta bas");
// console.log(ulut);

// let sda = confirm("eeeeeeee");

// console.log(sda);


let string = prompt("Input a seria of numbers to be found an average: ");
let arr = string.split(",");

let sum = 0;
let numberOfNumbers = arr.length;
arr.forEach((element) => 
    sum += Number(element)
);

let average = sum / numberOfNumbers;
console.log(average);


// 5, 77



