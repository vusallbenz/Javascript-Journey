// * String methods

let s = "Hello World";

// toLowerCase() and toUppercase()
// length()

// substring() 

let subString = s.substring(0, 5);
console.log(subString);

// split()
// trim() - deletes spaces at beginning and end

s = " Hello World "
let trim = s.trim();
console.log(trim);

//includes() 
//replace()
let string = "30 Days Of JavaScript";
console.log(string.replace('JavaScript', 'Python'));

//charAt()
//indexOf() and lastIndexOf()
//concat()
// startWith() and endWith()

// search()
let searchString = string.search("Days");
console.log(searchString);

//match()
string = 'I love JavaScript. If you do not love JavaScript what else can you love.'
console.log(string.match('love'));

//repeat()

// * Array methods

// push() - for adding to end
// unshift() - adding to start
//pop() {deleting element at end} and shift() {deleting element at start}

// splice()
let arr = [1, 2, 3, 4, 5];
arr.splice(2, 3);
console.log(arr);

// toString() - arr.toString() => 1,2,3,4,5
// join()
let joint = arr.join(", ");
console.log(joint);

//concat()
//slice()
arra = [1, 2, 3, 4, 5];
let arr1 = arra.slice(1, 3);
console.log(arr1);

//length
//reverse()
//indexOf()
//includes()
//sort()










