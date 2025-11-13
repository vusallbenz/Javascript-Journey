// * Decleration function

function declare(number) {
    console.log(`P: ${number}`);
}

declare(2);

// * Anonymous function

const anonymous = function () {
    console.log("Anonymous function");
}

const anonymous1 = () => console.log("Anonymous function");

anonymous();
anonymous1();

// * Expression function

const expression = function () {
    anonymous();
}

const expression1 = n => n * 2;

console.log(expression1(2));

// * Arrow function

const arrowF = n => n % 2 == 0;

console.log(arrowF(2));



// ? Turn decimal to binary
const decimalToBinary = decimal => {
    let s = "";

    while (decimal > 0) {
        decimal = Math.floor(decimal / 2);
        s = s.concat(String(decimal % 2));
    }

    return s.split('').reverse().join('');
}

console.log(decimalToBinary(8));

// ? Turn all array to integer type

let arr = ["1", "2", 3, 4, 5];

arr.forEach((e, index) => {
    arr[index] = Number(e) * 2;
});

console.log(arr);


function name(){}

const anonymousf = function(){}

const expressionf = n => n**2;

// * Casting
// TODO: String to Int

let n = Number("5");
//or
n = parseInt("4");
//or
n = +"5";

console.log(typeof n);






