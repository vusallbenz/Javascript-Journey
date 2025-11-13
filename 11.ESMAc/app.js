// * Destructing 

let arr = [1, 2, 3, 4];
let i1, i2, i3, i4;
i1 = arr[0];
i2 = arr[1];
i3 = arr[2];
i4 = arr[3];
console.log(i1 + " " + i2 + " " + i3 + " " + i4);

[i1, i2, i3, i4] = arr.reverse();

console.log(i1, i2, i3, i4);


let person = {
    username: "Vusal",
    id: "1Df"
}

person.username = "Top T";
person.id = "aa";

console.log(person);

let { username: a, id: b } = person;
console.log(a, b);

// * Spread 

let numbers = [10, 20, 30, 50];
function nameS(a, b, c, d) {
    return a + b + c + d;
}

console.log(nameS(...numbers));;

function sum(...arr) {
    let sum = 0;
    arr.forEach(e => sum += e);
    return sum
}

// const diller1 = ["Java","C#"]
// const diller2 = ["Php","Python" , diller1[0], diller1[1]]
// const diller2 = ["Php","Python" , ...diller1]

// console.log(diller2)


let numberS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// let [a,b , ...kalanSayilar] = numbers
// console.log(a,b,kalanSayilar)


const array1 = ["Enes", "Ali", "Veli", "Mehmet"]
// let array2 = []

// array2[0] = array1[0]
// array2[1] = array1[1]
// array2[2] = array1[2]
// array2[3] = array1[3]
//array1[0],array1[1],array1[2],array1[3]
const array2 = [...array1]

// console.log(array2)

// console.log(sum(1, 2, 3, 4, 5, 6, 7, 8));

// For-in and For-of 

for (let index in numberS) {
    console.log(index, numberS[index]); // * Gives index of each element
}

for (let value of numberS) {
    console.log(value, numberS.indexOf(value)); // * Gives value of each element
}

// * Map 

// let array = [1,2,3]

const map1 = new Map();

//SET
// map1.set(1,"Enes")
// map1.set(true,5)
// map1.set([1,2,3],{firstName : "Enes", lastName :"Bayram"})
// map1.set(true,"5")
let value;
// map1.set(34,"İstanbul")
// map1.set(35,"İzmir")
// map1.set(06,"Ankara")
// map1.set(01,"Adana")


//GET
// console.log(map1.get(6))
// console.log(map1.get(34))
// console.log(map1.get(35))


//SİZE
// value = map1.size;

//DELETE
// value = map1.delete(34)
// console.log(map1.size)
// console.log(value);


//HAS
// console.log(map1.has(55))


//For OF map üzerinde dönebiliriz.

// for(let [key,value] of map1){ // Destructing
//     console.log(key,value)
// }

// let array = [34, 'İstanbul'];
// let [a,b] = array;
// console.log(a,b)


// const keys = Array.from(map1.keys())
// keys.forEach((key)=>{
//     console.log(key, map1.get(key))
// })


// for(let key of map1.keys()){
//     console.log(key)
// }


// for(let value of map1.values()){
//     console.log(value)
// }


// let array = [1,2,3,4,5,6];


//MAPTEN ARRAY'E ÇEVİRMEK

// const array2 = [
//     [34,"İstanbul"],
//     [35,"İzmir"],
//     [06,"Ankara"],
//     [01,"Adana"]
// ]
// const array = Array.from(map1);

// array.forEach((value)=>{
//     console.log(value[0] , value[1])
// })


//ARRAY 'İ MAP E CEVİRMEK

// const array2 = [
//     [34,"İstanbul"],
//     [35,"İzmir"],
//     [06,"Ankara"],
//     [01,"Adana"]
// ]

// const myMap = new Map(array2);

// const myArray = Array.from(myMap);
// console.log(myArray)

let key = {username:"Enes"};

map1.set(34,"İstanbul");
map1.set(35,"İzmir");
map1.set(6,"Ankara");
map1.set(1,"Adana");
map1.set(key, "Obje");


console.log(map1.get(key));

const set = new Set();

//add metodu

set.add(true)
set.add(3.14)
set.add("Enes")
// set.add("Enes")
// set.add("Enes")
// set.add("Enes")
// set.add("Enes")
// set.add("Enes")
set.add(7)
set.add({username:"enes" , password : "1"});
set.add([1,2,3,4])




//Size
// console.log(set.size)


//delete

// set.delete("Enes")
// set.delete(7)
// set.delete([1,2,3,4])
// console.log(set.size)


//Has
// console.log(set.has("Ali"))

// For of döngüsü
for(let value of set){
    console.log(value)
}

const values = Array.from(set);
values.forEach((value)=>{
    console.log(value)
})


//SET DEN ARRAY OLUŞTURMA
 const valueS = Array.from(set);


//ARRAY DEN SET OLUŞTURMAK

let array = [1,"Enes",true,"Mustafa",15,[1,2,3]]

const newSet = new Set(array);
console.log(newSet)


// * Template literals
let first = 5;
let second = 6;

console.log(`Write first: ${first}`);