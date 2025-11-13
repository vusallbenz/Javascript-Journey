console.log("3");
console.log("1");
console.log("4");
console.log("2");

let array = [2, 3, 1, 4];
array.sort();

array.forEach(e => console.log(e));

function factorial(number) {
    if (number < 0) return;
    if (number == 0) return 1;
    if (number == 1) return 1;
    return factorial(number - 1) * number;
}

console.log(factorial(5));

let n = "153"; 
let result = 0;

for(let i = 0; i < n.length; i++){
    result += n.charAt(i) ** n.length;
}

console.log(Number(n) == result);

let alma = "tehmez";

console.log();

/*
factorial(5)
fact(4) * 5
fact(3) * 4 * 5
*/

