let date = new Date();

console.log(date);
console.log(date.getTime());
console.log(date.getFullYear());
console.log(date.getDay());

console.log(date.toLocaleDateString());
console.log(date.toLocaleTimeString());
console.log(date.toLocaleString());

// Reference Type : Primitive and Civilized data types

/* 
* In Primitive data types reference is to the value, whilst in Civilized data 
* types(Array, Object and Function) reference is to the place it is hold in stack memory.
*/

let arr1 = [1, 2, 3];
let arr2 = arr1;

arr2[0] = 2;
console.log(arr1.toString());