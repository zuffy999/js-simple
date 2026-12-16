/*
switch - (конструкція вибору) - за допомогою якої можливо відслідити зміну в одній змінній */


let dayNumber = Math.floor(1 + Math.random() * 7);                  //0 - 6
console.log("Number of day: ", dayNumber); 

if(dayNumber == 0) {
    console.log("Пн");
} else if(dayNumber == 1) {
    console.log("Вт");
} else if(dayNumber == 6) {
    console.log("Нд")
}


switch (dayNumber) {
  case 0:
    console.log("Пн");
    break;
  case 1:
    console.log("Вт");
    break;
  case 2:
    console.log("Ср");
    break;
  case 3:
    console.log("Чт");
    break;
  case 4:
    console.log("Пт");
    break;
  case 5:
    console.log("Сб");
    break;
  case 6:
    console.log("Нд");
    break;
}


/* 
 ВІдомий номер місяця. Вказати його пору року.
 **/


/*
 Відомий номер місяця. Вказати його пору року.
 **/

let monthNumber = Math.floor(Math.random() * 12); // 0 - 11
console.log("Number of month: ", monthNumber);


if (monthNumber === 11 || monthNumber === 0 || monthNumber === 1) {
    console.log("Зима");
} else if (monthNumber >= 2 && monthNumber <= 4) {
    console.log("Весна");
} else if (monthNumber >= 5 && monthNumber <= 7) {
    console.log("Літо");
} else if (monthNumber >= 8 && monthNumber <= 10) {
    console.log("Осінь");
}


switch (monthNumber) {
    case 11:
    case 0:
    case 1: {
        console.log("Зима");
        break;
    }
    case 2:
    case 3:
    case 4: {
        console.log("Весна");
        break;
    }
    case 5:
    case 6:
    case 7: {
        console.log("Літо");
        break;
    }
    case 8:
    case 9:
    case 10: {
        console.log("Осінь");
        break;
    }
}

// 6, 7, 8, 9, 10, 11, 12, 13, 14
// 0 - 3 suit
// ♠ ♥ ♣ ♦

let rank = Math.floor(6 + Math.random() * 9); // 6 - 14
let suit = Math.floor(Math.random() * 4);     // 0 - 3
console.log("ранг карти:", rank, "| масть", suit);

let rankName = "";

switch (rank) {
    case 6: {
        rankName = "6";
        break;
    }
    case 7: {
        rankName = "7";
        break;
    }
    case 8: {
        rankName = "8";
        break;
    }
    case 9: {
        rankName = "9";
        break;
    }
    case 10: {
        rankName = "10";
        break;
    }
    case 11: {
        rankName = "J";
        break;
    }
    case 12: {
        rankName = "Q";
        break;
    }
    case 13: {
        rankName = "K";
        break;
    }
    case 14: {
        rankName = "A";
        break;
    }
}

let suitSymbol = "";

if (suit === 0) {
    suitSymbol = "♠";
} else if (suit === 1) {
    suitSymbol = "♥";
} else if (suit === 2) {
    suitSymbol = "♣";
} else if (suit === 3) {
    suitSymbol = "♦";
}

console.log("Card:", rankName + suitSymbol);

/*
У деяких країнах Далекого Сходу (Китаї, Японії та інших.) використовувався
(і неофіційно використовується в даний час) календар, що відрізняється
від застосовуваного нами. Цей календар є 60-річною циклічну систему. Кожен
60-річний цикл складається з п'яти 12-річних
підциклів. У кожному підциклі року носять назви тварин: Щур, Корова,
Тигр, Заєць, Дракон, Змія, Кінь, Вівця, Мавпа, Півень, Собака та Свиня.
Крім того, у назві року фігурують кольори тварин, які пов'язані
з п'ятьма елементами природи - Деревом (зелений), Вогнем (червоний), Земля
лей (жовтий), Металом (білий) та Водою (чорний). В результаті кожне животне (і
його рік) має символічний колір,
причому колір цей не збігається з його "природним" забарвленням - Тигр може бути
червоним
ним, Свиня - червоний, а Кінь - зелений. Наприклад, 1984 рік - рік
початку чергового циклу - називався роком Зеленого Щура. Кожен колір
у циклі (починаючи із зеленого) "діє" два роки, тому через кожні
60 років ім'я року (тварина та її колір) повторюється.
Скласти програму, яка за заданим номером року нашої ери n печатане його назву за
описаним календарем у вигляді: "Щур, Зелений".
значення n >= 1984;
*/


let year = 1984 + Math.floor(Math.random() * (2176 - 1984));
console.log("Рік:", year);

let diff = year - 1984; 
let animal = "";
let color = "";

switch (diff % 12) {
    case 0: {
        animal = "Крисак";
        break;
    }
    case 1: {
        animal = "Бик";
        break;
    }
    case 2: {
        animal = "Тигр";
        break;
    }
    case 3: {
        animal = "Заєць";
        break;
    }
    case 4: {
        animal = "Дракон";
        break;
    }
    case 5: {
        animal = "Змія";
        break;
    }
    case 6: {
        animal = "Кінь";
        break;
    }
    case 7: {
        animal = "Баран";
        break;
    }
    case 8: {
        animal = "Макака";
        break;
    }
    case 9: {
        animal = "Петух";
        break;
    }
    case 10: {
        animal = "Собакен";
        break;
    }
    case 11: {
        animal = "Свинтус";
        break;
    }
}

switch (diff % 10) {
    case 0:
    case 1: {
        color = "Зелений";
        break;
    }
    case 2:
    case 3: {
        color = "Червоний";
        break;
    }
    case 4:
    case 5: {
        color = "Жовтий";
        break;
    }
    case 6:
    case 7: {
        color = "Білий";
        break;
    }
    case 8:
    case 9: {
        color = "Чорний";
        break;
    }
}

console.log(animal + ", " + color);






