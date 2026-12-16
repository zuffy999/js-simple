// 1. Цикл for
// 1.1. Числа від 1 до 100
for (let i = 1; i <= 100; i++) {
    console.log(i);
}

// 1.2. Сума чисел від 1 до N
let n1_2 = Number(prompt("1.2 Введіть число N:"));
let sum1_2 = 0;

for (let i = 1; i <= n1_2; i++) {
    sum1_2 += i;
}

console.log(sum1_2);

// 1.3. Таблиця множення
let num1_3 = Number(prompt("1.3 Введіть число для таблиці множення:"));

for (let i = 1; i <= 10; i++) {
    console.log(num1_3 + " * " + i + " = " + (num1_3 * i));
}

// 1.4. Парні числа від A до B
let a1_4 = Number(prompt("1.4 Введіть число A:"));
let b1_4 = Number(prompt("1.4 Введіть число B:"));

for (let i = a1_4; i <= b1_4; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// 1.5. Факторіал числа N
let n1_5 = Number(prompt("1.5 Введіть натуральне число N для факторіалу:"));
let fact1_5 = 1;

for (let i = 1; i <= n1_5; i++) {
    fact1_5 *= i;
}

console.log(fact1_5);

// 2. Цикл while
// 2.1. Зворотний відлік від N до 1
let n2_1 = Number(prompt("2.1 Введіть число N для зворотного відліку:"));

while (n2_1 >= 1) {
    console.log(n2_1);
    n2_1--;
}

// 2.2. Сума цифр числа
let num2_2 = Number(prompt("2.2 Введіть ціле додатне число (сума цифр):"));
let sum2_2 = 0;

while (num2_2 > 0) {
    sum2_2 += num2_2 % 10;
    num2_2 = Math.floor(num2_2 / 10);
}

console.log(sum2_2);

// 2.3. Кількість цифр у числі
let num2_3 = Number(prompt("2.3 Введіть натуральне число (кількість цифр):"));
let count2_3 = 0;

while (num2_3 > 0) {
    count2_3++;
    num2_3 = Math.floor(num2_3 / 10);
}

console.log(count2_3);

// 2.4. Подвоєння числа до N
let n2_4 = Number(prompt("2.4 Введіть число N (подвоєння):"));
let val2_4 = 1;

while (val2_4 <= n2_4) {
    console.log(val2_4);
    val2_4 *= 2;
}

// 2.5. Вгадування числа
let secret2_5 = 42;
let guess2_5 = Number(prompt("2.5 Вгадайте число:"));

while (guess2_5 !== secret2_5) {
    if (guess2_5 < secret2_5) {
        alert("Загадане число більше");
    } else {
        alert("Загадане число менше");
    }
    guess2_5 = Number(prompt("2.5 Спробуйте ще раз:"));
}

alert("Ви вгадали!");

// 3. Цикл do while
// 3.1. Введення додатного числа
let num3_1;

do {
    num3_1 = Number(prompt("3.1 Введіть додатне число:"));
} while (num3_1 <= 0);

console.log("Ви ввели: " + num3_1);

// 3.2. Калькулятор
let again3_2;

do {
    let a3_2 = Number(prompt("3.2 Введіть перше число:"));
    let op3_2 = prompt("3.2 Введіть операцію (+, -, *, /):");
    let b3_2 = Number(prompt("3.2 Введіть друге число:"));
    let res3_2;

    if (op3_2 === "+") {
        res3_2 = a3_2 + b3_2;
    } else if (op3_2 === "-") {
        res3_2 = a3_2 - b3_2;
    } else if (op3_2 === "*") {
        res3_2 = a3_2 * b3_2;
    } else if (op3_2 === "/") {
        res3_2 = a3_2 / b3_2;
    }

    alert("Результат: " + res3_2);
    again3_2 = prompt("3.2 Продовжити? (так / ні)");
} while (again3_2 === "так");

// 3.3. Меню програми
let choice3_3;

do {
    choice3_3 = Number(prompt("3.3 Меню:\n1 — Привітання\n2 — Інформація про програму\n3 — Вихід"));

    if (choice3_3 === 1) {
        alert("Привіт, користувачу!");
    } else if (choice3_3 === 2) {
        alert("Навчальна програма на JavaScript, версія 1.0");
    }
} while (choice3_3 !== 3);

// 3.4. Перевірка пароля
let pass3_4 = "1234";
let input3_4;

do {
    input3_4 = prompt("3.4 Введіть пароль:");
} while (input3_4 !== pass3_4);

alert("Доступ дозволено");

// 3.5. Гра «Вгадай число»
let secret3_5 = Math.floor(Math.random() * 100) + 1;
let guess3_5;
let attempts3_5 = 0;

do {
    guess3_5 = Number(prompt("3.5 Вгадайте число від 1 до 100:"));
    attempts3_5++;

    if (guess3_5 < secret3_5) {
        alert("Потрібно ввести більше число");
    } else if (guess3_5 > secret3_5) {
        alert("Потрібно ввести менше число");
    }
} while (guess3_5 !== secret3_5);

alert("Вітаю! Кількість спроб: " + attempts3_5);

// 4. Додаткове завдання (кратні 3 і 5)
// 4.1. Варіант через for
let n4_1 = Number(prompt("4.1 (for) Введіть число N:"));
let sum4_1 = 0;

for (let i = 1; i <= n4_1; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log(i);
        sum4_1 += i;
    }
}

console.log("Сума (for): " + sum4_1);

// 4.2. Варіант через while
let n4_2 = Number(prompt("4.2 (while) Введіть число N:"));
let sum4_2 = 0;
let i4_2 = 1;

while (i4_2 <= n4_2) {
    if (i4_2 % 3 === 0 && i4_2 % 5 === 0) {
        console.log(i4_2);
        sum4_2 += i4_2;
    }
    i4_2++;
}

console.log("Сума (while): " + sum4_2);

// 4.3. Варіант через do while
let n4_3 = Number(prompt("4.3 (do while) Введіть число N:"));
let sum4_3 = 0;
let i4_3 = 1;

do {
    if (i4_3 % 3 === 0 && i4_3 % 5 === 0) {
        console.log(i4_3);
        sum4_3 += i4_3;
    }
    i4_3++;
} while (i4_3 <= n4_3);

console.log("Сума (do while): " + sum4_3);