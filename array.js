// Array
/*
    Масив - совокупність даних асоциативно пов'язаних між собою
**/

// створення пустого масиву (його структури)
let tempArray = [];

let min = -15;
let max = 2;

for (let i = 0; i < 31; i++) {
    tempArray[i] = (min + Math.random() * (max - min)).toFixed(1);
}
console.log(tempArray)

console.log("Temp of 7 day: ", tempArray[6]);
/*tempArray[56] = -5.5;
console.log("Temp of 57 day: ", tempArray[56]);
console.log(tempArray) */

let delIndex = Math.floor(Math.random() * 31);
console.log("Index to remove: ", delIndex);
delete tempArray[delIndex];
console.log("Array after remove");
console.log(tempArray);
console.log("Capacity of array: ", tempArray.length);

for (let i = delIndex; i < tempArray.length - 1; i++) {
    tempArray[i] = tempArray[i + 1];
}
tempArray.length--;
console.log(tempArray);


tempArray[tempArray.length] = -15;
tempArray.push("Makaka");           //додати новий елемент в кінець
console.log(tempArray);
tempArray.pop()                     //видалити елемент з кінця масива
tempArray.unshift("Makaka");        //додати новий елемент в початок масиву
tempArray.shift()                   //видаляє перший елемент з масиву

//linear search
let searchValue = tempArray[Math.floor(Math.random() * tempArray.length)];
console.log("Find value: ", searchValue);
let searchIndexValue = -1;
for (let i = 0; i < tempArray.length; i++) {
    if(searchValue === tempArray[i]) {
        searchIndexValue = i;
        break
    }
}
if(searchIndexValue == -1) {
    console.log("Value ", searchValue, " not Found");
} else {
    console.log("Value founded: ", searchIndexValue, " position");
}

console.log(tempArray.includes(searchValue))        //true - false
console.log(tempArray.indexOf(searchValue))         //-1 or founed index

console.log(tempArray.find((num) => num > -3));       // пошук значення по умові
console.log(tempArray.findIndex((num) => num > -3));  // пошук індекса значення по умові


// для перебору всіх елементів масиву
tempArray.forEach((elem, index) => {
    console.log(index, " - ", elem);
});


// Трансформує новий масив на основі перебору даних
let newArray = tempArray.map((num) => {
    if (Math.floor(num) % 2 === 1) {
        return num;
    } else {
        return num * 2;
    }
})

console.log(newArray);
//map не змінює оригінальний масив

let filtredArray = tempArray.filter((num) => num > 0)
console.log(filteredArray)

let rightAside = tempArray.splice(tempArray.length / 2);
console.log(rightAside);
let leftAside = tempArray.splice(0, tempArray.length / 2);
console.log(leftAside);

tempArray.splice(tempArray.length / 2, 0, "Кокос");
console.log(tempArray);
