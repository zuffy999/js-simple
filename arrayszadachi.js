// 1. push() — додавання елементів у кінець масиву
// 1.1
let fruits = ["яблуко", "банан", "груша"];
fruits.push("апельсин", "ківі");
console.log(fruits);

// 1.2
let nums1_2 = [1, 2, 3, 4];
nums1_2.push(5, 6, 7);
console.log(nums1_2);

// 1.3
let students = [];
students.push("Олег", "Іван", "Марія", "Анна", "Максим");
console.log(students);

// 2. pop() — видалення останнього елемента
// 2.1
let nums2_1 = [10, 20, 30, 40];
nums2_1.pop();
console.log(nums2_1);

// 2.2
let colors2_2 = ["червоний", "синій", "зелений", "жовтий", "чорний"];
colors2_2.pop();
colors2_2.pop();
console.log(colors2_2);

// 2.3
let purchases = ["хліб", "молоко", "сир", "яйця"];
let lastPurchase = purchases.pop();
console.log(lastPurchase);
console.log(purchases);

// 3. unshift() — додавання елементів на початок масиву
// 3.1
let nums3_1 = [2, 3, 4];
nums3_1.unshift(1);
console.log(nums3_1);

// 3.2
let names3_2 = ["Іван", "Марія", "Анна"];
names3_2.unshift("Олег", "Максим");
console.log(names3_2);

// 3.3
let messages = ["Привіт", "Як справи?"];
messages.unshift("Нове повідомлення");
console.log(messages);

// 4. shift() — видалення першого елемента
// 4.1
let nums4_1 = [5, 10, 15, 20];
nums4_1.shift();
console.log(nums4_1);

// 4.2
let cities = ["Київ", "Полтава", "Львів", "Одеса", "Харків"];
cities.shift();
cities.shift();
console.log(cities);

// 4.3
let queue = ["Олег", "Іра", "Максим", "Анна"];
let firstClient = queue.shift();
console.log(firstClient);
console.log(queue);

// 5. forEach() — перебір елементів масиву
// 5.1
let nums5_1 = [1, 2, 3, 4, 5];
nums5_1.forEach((num) => {
    console.log(num);
});

// 5.2
let names5_2 = ["Олег", "Іван", "Марія"];
names5_2.forEach((name) => {
    console.log("Привіт, " + name + "!");
});

// 5.3
let prices5_3 = [100, 200, 300, 400];
prices5_3.forEach((price) => {
    console.log("Ціна товару: " + price + " грн");
});

// 6. map() — створення нового масиву на основі існуючого
// 6.1
let nums6_1 = [1, 2, 3, 4, 5];
let doubled6_1 = nums6_1.map((num) => num * 2);
console.log(doubled6_1);

// 6.2
let prices6_2 = [100, 200, 300, 400];
let pricesWithTax = prices6_2.map((price) => price * 1.2);
console.log(pricesWithTax);

// 6.3
let names6_3 = ["олег", "іван", "марія"];
let bigNames = names6_3.map((name) => name[0].toUpperCase() + name.slice(1));
console.log(bigNames);

// 7. filter() — фільтрація елементів масиву
// 7.1
let nums7_1 = [1, 5, 8, 12, 15, 20];
let moreThanTen = nums7_1.filter((num) => num > 10);
console.log(moreThanTen);

// 7.2
let nums7_2 = [10, 15, 20, 25, 30, 35];
let evenNums = nums7_2.filter((num) => num % 2 === 0);
console.log(evenNums);

// 8. find() — пошук першого елемента за умовою
// 8.1
let nums8_1 = [3, 7, 12, 18, 25];
let firstBig = nums8_1.find((num) => num > 10);
console.log(firstBig);

// 8.2
let names8_2 = ["Олег", "Іван", "Марія", "Анна"];
let foundName = names8_2.find((name) => name === "Марія");
console.log(foundName);

// 9. findIndex() — пошук індексу елемента
// 9.1
let nums9_1 = [10, 20, 30, 40];
let idx9_1 = nums9_1.findIndex((num) => num === 30);
console.log(idx9_1);

// 9.2
let nums9_2 = [5, 10, 15, 20, 25];
let idx9_2 = nums9_2.findIndex((num) => num > 15);
console.log(idx9_2);

// 9.3
let names9_3 = ["Олег", "Марія", "Іван", "Анна"];
let idx9_3 = names9_3.findIndex((name) => name === "Іван");
console.log(idx9_3);

// 10. includes() — перевірка наявності елемента
// 10.1
let nums10_1 = [1, 2, 3, 4, 5];
console.log(nums10_1.includes(3));

// 10.2
let colors10_2 = ["red", "green", "blue"];
console.log(colors10_2.includes("yellow"));

// 10.3
let roles = ["admin", "user", "moderator"];
let hasAdmin = roles.includes("admin");
console.log(hasAdmin);

// 11. indexOf() — пошук індексу елемента
// 11.1
let nums11_1 = [10, 20, 30, 40];
console.log(nums11_1.indexOf(20));

// 11.2
let fruits11_2 = ["яблуко", "банан", "груша", "апельсин"];
console.log(fruits11_2.indexOf("груша"));

// 11.3
let nums11_3 = [1, 2, 3, 2, 4, 2];
console.log(nums11_3.indexOf(2));

// 12. slice() — копіювання частини масиву
// 12.1
let nums12_1 = [1, 2, 3, 4, 5, 6];
let firstThree = nums12_1.slice(0, 3);
console.log(firstThree);

// 12.2
let letters = ["a", "b", "c", "d", "e"];
let partLetters = letters.slice(1, 4);
console.log(partLetters);

// 12.3
let names12_3 = ["Олег", "Іван", "Марія", "Анна", "Максим", "Діма", "Андрій"];
let lastThreeNames = names12_3.slice(-3);
console.log(lastThreeNames);
console.log(names12_3);

// 13. splice() — додавання, видалення та заміна елементів
// 13.1
let nums13_1 = [1, 2, 3, 4, 5];
nums13_1.splice(2, 1);
console.log(nums13_1);

// 13.2
let names13_2 = ["Олег", "Іван", "Анна"];
names13_2.splice(1, 1, "Марія");
console.log(names13_2);

// 13.3
let nums13_3 = [10, 20, 40, 50];
nums13_3.splice(2, 0, 30);
console.log(nums13_3);

// 14. sort() — сортування масиву
// 14.1
let nums14_1 = [5, 2, 8, 1, 9, 3];
nums14_1.sort((a, b) => a - b);
console.log(nums14_1);

// 14.2
let nums14_2 = [15, 3, 100, 25, 8];
nums14_2.sort((a, b) => b - a);
console.log(nums14_2);

// 14.3
let names14_3 = ["Марія", "Олег", "Анна", "Іван"];
names14_3.sort();
console.log(names14_3);

// 15. reverse() — перевертання масиву
// 15.1
let nums15_1 = [1, 2, 3, 4, 5];
nums15_1.reverse();
console.log(nums15_1);

// 15.2
let names15_2 = ["Олег", "Іван", "Марія"];
names15_2.reverse();
console.log(names15_2);

// 15.3
let nums15_3 = [10, 20, 30, 40, 50, 60];
let reversedCopy = nums15_3.slice().reverse();
console.log(reversedCopy);
console.log(nums15_3);

// 16. join() — об'єднання елементів масиву в рядок
// 16.1
let words = ["Привіт", "світ"];
console.log(words.join(" "));

// 16.2
let dateParts = [2026, 12, 17];
console.log(dateParts.join("-"));

// 16.3
let ingredients = ["борошно", "яйця", "молоко", "цукор"];
console.log(ingredients.join(", "));

// 17. concat() — об'єднання масивів
// 17.1
let arr17_1a = [1, 2, 3];
let arr17_1b = [4, 5, 6];
let merged17_1 = arr17_1a.concat(arr17_1b);
console.log(merged17_1);

// 17.2
let names17_2a = ["Олег", "Іван"];
let names17_2b = ["Марія", "Анна"];
let allNames17_2 = names17_2a.concat(names17_2b);
console.log(allNames17_2);

// 17.3
let goods1 = ["телефон", "ноутбук"];
let goods2 = ["мишка", "клавіатура"];
let goods3 = ["навушники", "монітор"];
let allGoods = goods1.concat(goods2, goods3);
console.log(allGoods);

// 18. reduce() — зведення масиву до одного значення
// 18.1
let nums18_1 = [1, 2, 3, 4, 5];
let sum18_1 = nums18_1.reduce((acc, num) => acc + num, 0);
console.log(sum18_1);

// 18.2
let nums18_2 = [10, 20, 30, 40, 50];
let mult18_2 = nums18_2.reduce((acc, num) => acc * num, 1);
console.log(mult18_2);

// 19. some() — перевірка, чи хоча б один елемент відповідає умові
// 19.1
let nums19_1 = [1, 3, 5, 8, 9];
console.log(nums19_1.some((num) => num % 2 === 0));

// 19.2
let nums19_2 = [10, 20, 30, 40];
console.log(nums19_2.some((num) => num > 35));

// 20. every() — перевірка, чи всі елементи відповідають умові
// 20.1
let nums20_1 = [2, 4, 6, 8];
console.log(nums20_1.every((num) => num % 2 === 0));

// 20.2
let nums20_2 = [10, 20, 30, 40];
console.log(nums20_2.every((num) => num > 5));

// 21. flat() — вирівнювання вкладених масивів
// 21.1
let arr21_1 = [[1, 2], [3, 4], [5, 6]];
console.log(arr21_1.flat());

// 21.2
let arr21_2 = [[1, 2], [3, [4, 5]], [6]];
console.log(arr21_2.flat(1));

// 21.3
let arr21_3 = [[[1, 2]], [[3, 4]], [[5, 6]]];
console.log(arr21_3.flat(Infinity));

// 22. flatMap() — перетворення та вирівнювання масиву
// 22.1
let nums22_1 = [1, 2, 3];
let doubled22_1 = nums22_1.flatMap((num) => [num, num]);
console.log(doubled22_1);

// 22.2
let names22_2 = ["Олег", "Марія"];
let namesWithLength = names22_2.flatMap((name) => [name, name.length]);
console.log(namesWithLength);

// 22.3
let nums22_3 = [1, 2, 3, 4];
let numsWithSquare = nums22_3.flatMap((num) => [num, num * num]);
console.log(numsWithSquare);