let number = 47;

let tens = Math.floor(number / 10);
let units = number % 10;

let sum = tens + units;
let multiplication = tens * units;

console.log("Десятки:", tens);
console.log("Одиниці:", units);
console.log("Сума цифр:", sum);
console.log("Добуток цифр:", multiplication);


let a = -10 + Math.random() * 20;
let b = -10 + Math.random() * 20;
let c = -10 + Math.random() * 20;

console.log("A:", a, "B:", b, "C:", c);


console.log(a > 100 && b > 100);


console.log((a % 2 === 0) !== (b % 2 === 0));


console.log(a > 0 || b > 0);


console.log(a % 3 === 0 && b % 3 === 0 && c % 3 === 0);


console.log(
    Number(a < 50) + Number(b < 50) + Number(c < 50) === 1
);


console.log(a < 0 || b < 0 || c < 0);