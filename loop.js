// Тема: Loop


//for
//while
//do while
//for in


for (let i = 1; i <= 10; i++) {
    console.log(`2 x ${1} = ${2 * i}`);
}

for (let i = 1; i <= 10; i++) {
    console.log(`2 x ${1} = ${3 * i}`);
}

for (let i = 1; i <= 10; i++) {
    console.log(`2 x ${1} = ${4 * i}`);
}

for (let i = 1; i <= 10; i++) {
    console.log(`2 x ${1} = ${5 * i}`);
}

for (let i = 1; i <= 10; i++) {
    console.log(`2 x ${1} = ${6 * i}`);
}

for (let i = 1; i <= 10; i++) {
    console.log(`2 x ${1} = ${7 * i}`);
}

for (let i = 1; i <= 10; i++) {
    console.log(`2 x ${1} = ${8 * i}`);
}

for (let i = 1; i <= 10; i++) {
    console.log(`2 x ${1} = ${9 * i}`);
}



//Табличка множення
let l0per = 2;
let r0per = 1;

for (let i = 0; i < 72; i++) {
    console.log(`${l0per} x ${r0per} = ${l0per * r0per}`);
    r0per++;
    if (r0per == 10) {
        r0per = 1;
        l0per++;
    }
}


// Дюйм => mm
// 1" => 25.4mm
// 12 - 103 (вкл)

let = 12

for (let i = 12; i <= 103; i++) {
    console.log(i + " = " + i * 25.4);
}

//Показати на екрані всі парні числа від 156 до 988
for (let i = 156; i <= 988; i += 2) {
    console.log(i)
}  


//показати на екран всі парні числа від 988 до 156

//while
let randValue = Math.floor(Math.random() * 10000000);
console.log("Rand value:", randValue);

let count = 0; 
let sum = 0;   
let max = 0;   
let min = 9;   

while (randValue > 0) {
    let digit = randValue % 10;

    sum = sum + digit;
    count++;

    if (digit > max) {
        max = digit;
    }

    if (digit < min) {
        min = digit;
    }

    randValue = Math.floor(randValue / 10);
}

let avg = sum / count;
let diff = max - min;

console.log("Кількість розрядів:", count);
console.log("Сума цифр:", sum);
console.log("Середнє арифметичне:", avg);
console.log("Максимальна цифра:", max);
console.log("Мінімальна цифра:", min);
console.log("Різниця між max і min:", diff);
