// 1. Факторіал числа
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

console.log("1:", factorial(5)); 
console.log("1:", factorial(4)); 
console.log("1:", factorial(1)); 

// 2. Сума чисел від 1 до N
function sumTo(n) {
    if (n <= 1) return n;
    return n + sumTo(n - 1);
}

console.log("2:", sumTo(5)); 
console.log("2:", sumTo(10));
console.log("2:", sumTo(3)); 

/*
  Функція sumTo(n) рахує суму всіх чисел від 1 до n за допомогою рекурсії:
  1. Базовий випадок: якщо n <= 1, зупиняємося і повертаємо n (це "гальма", щоб не було нескінченного циклу).
  2. Рекурсивний крок: залишаємо поточне число n і викликаємо цю ж функцію для n - 1.
  На прикладі sumTo(5): спочатку спускаємося вниз (5 + 4 + 3 + 2 + 1), а потім на поверненні все складаємо і отримуємо 15. */

// 3. Підрахунок цифр числа
function countDigits(n) {
    n = Math.abs(n); 
    if (n < 10) return 1; 
    return 1 + countDigits(Math.floor(n / 10));
}

console.log("3:", countDigits(12345)); 
console.log("3:", countDigits(789));   
console.log("3:", countDigits(5));     
console.log("3:", countDigits(1000));  
console.log("3:", countDigits(0));    
console.log("3:", countDigits(-456));  

// 4. Розворот рядка
function reverseString(str) {
    if (str.length <= 1) return str;
    return str[str.length - 1] + reverseString(str.slice(0, -1));
}

console.log("4:", reverseString("hello"));      
console.log("4:", reverseString("JavaScript")); 
console.log("4:", reverseString("abc"));        

// 5. Сума елементів масиву
function arraySum(arr) {
    if (arr.length === 0) return 0;
    return arr[0] + arraySum(arr.slice(1));
}

console.log("5:", arraySum([1, 2, 3, 4]));  
console.log("5:", arraySum([10, 20, 30]));  
console.log("5:", arraySum([]));            

// 6. Знайти максимальне число
function findMax(arr) {
    if (arr.length === 0) return undefined; 
    if (arr.length === 1) return arr[0];

    const restMax = findMax(arr.slice(1));
    return arr[0] > restMax ? arr[0] : restMax;
}

console.log("6:", findMax([1, 5, 3, 9, 2]));  
console.log("6:", findMax([10, 20, 5]));      
console.log("6:", findMax([-5, -2, -10]));    
console.log("6:", findMax([]));              

// 7. Перевірка паліндрому
function isPalindrome(str) {
    if (str.length <= 1) return true;
    if (str[0] !== str[str.length - 1]) return false;
    return isPalindrome(str.slice(1, -1));
}

console.log("7:", isPalindrome("level")); 
console.log("7:", isPalindrome("madam")); 
console.log("7:", isPalindrome("hello")); 
console.log("7:", isPalindrome("radar")); 

// 8. Підрахунок входжень елемента
function countOccurrences(arr, target) {
    if (arr.length === 0) return 0;
    const match = arr[0] === target ? 1 : 0;
    return match + countOccurrences(arr.slice(1), target);
}

console.log("8:", countOccurrences([1, 2, 3, 2, 2, 4], 2)); 
console.log("8:", countOccurrences(["a", "b", "a"], "a"));  
console.log("8:", countOccurrences([5, 5, 5], 10));        


// 9. Розгортання вкладеного масиву
function flattenArray(arr) {
    if (arr.length === 0) return [];
    const first = Array.isArray(arr[0]) ? flattenArray(arr[0]) : [arr[0]];
    return first.concat(flattenArray(arr.slice(1)));
}

console.log("9:", flattenArray([1, [2, [3, 4]], 5]));     
console.log("9:", flattenArray([[1, 2], [3, [4, 5]]]));   
console.log("9:", flattenArray([1, 2, 3]));               

// 10. Глибока сума масиву
function deepSum(arr) {
    if (arr.length === 0) return 0;
    const first = Array.isArray(arr[0]) ? deepSum(arr[0]) : arr[0];
    return first + deepSum(arr.slice(1));
}

console.log("10:", deepSum([1, [2, 3], [4, [5]]]));    
console.log("10:", deepSum([[10, 20], [30, [40]]]));     
console.log("10:", deepSum([1, 2, [3, [4, [5]]]]));       

// 11. Генерація всіх можливих комбінацій
function generateCombinations(arr) {
    if (arr.length === 0) return [[]];

    const first = arr[0];
    const rest = generateCombinations(arr.slice(1));


    function prepend(list) {
        if (list.length === 0) return [];
        return [[first, ...list[0]], ...prepend(list.slice(1))];
    }

    return [...rest, ...prepend(rest)];
}

console.log("11:", generateCombinations([1, 2]));
console.log("11:", generateCombinations(["a", "b", "c"]));

// 12. Пошук усіх індексів елемента
function findAllIndexes(arr, target, index = 0) {
    if (index === arr.length) return [];
    const rest = findAllIndexes(arr, target, index + 1);
    return arr[index] === target ? [index, ...rest] : rest;
}

console.log("12:", findAllIndexes([5, 2, 5, 3, 5, 8], 5)); 
console.log("12:", findAllIndexes(["a", "b", "a", "c"], "a")); 
console.log("12:", findAllIndexes([1, 2, 3, 4], 10));