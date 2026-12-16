// ==========================================
// 🟢 Рівень 1 — Easy (початковий)
// ==========================================

// 4. Оцінка студента
{
    let grade = 5;

    switch (grade) {
        case 5: {
            console.log("Відмінно");
            break;
        }
        case 4: {
            console.log("Добре");
            break;
        }
        case 3: {
            console.log("Задовільно");
            break;
        }
        case 2: {
            console.log("Незадовільно");
            break;
        }
        case 1: {
            console.log("Дуже погано");
            break;
        }
        default: {
            console.log("Невідома оцінка");
            break;
        }
    }
}

// 5. Світлофор
{
    let color = "yellow";

    switch (color) {
        case "red": {
            console.log("Стій!");
            break;
        }
        case "yellow": {
            console.log("Приготуйся!");
            break;
        }
        case "green": {
            console.log("Можна йти!");
            break;
        }
        default: {
            console.log("Невідомий сигнал");
            break;
        }
    }
}

// ==========================================
// 🟡 Рівень 2 — Medium (середній)
// ==========================================

// 6. Простий чат-бот
{
    let message = "how are you";

    switch (message) {
        case "hello": {
            console.log("Привіт!");
            break;
        }
        case "how are you": {
            console.log("У мене все добре!");
            break;
        }
        case "bye": {
            console.log("До побачення!");
            break;
        }
        case "thanks": {
            console.log("Будь ласка!");
            break;
        }
        default: {
            console.log("Я не розумію");
            break;
        }
    }
}

// 7. Визначення типу транспорту
{
    let transport = "plane";

    switch (transport) {
        case "car":
        case "bus":
        case "truck": {
            console.log("Наземний транспорт");
            break;
        }
        case "plane":
        case "helicopter": {
            console.log("Повітряний транспорт");
            break;
        }
        case "ship":
        case "boat": {
            console.log("Водний транспорт");
            break;
        }
        default: {
            console.log("Невідомий транспорт");
            break;
        }
    }
}

// 8. Кількість днів у місяці
{
    let month = 2;
    let year = 2024;

    switch (month) {
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12: {
            console.log("31 день");
            break;
        }
        case 4:
        case 6:
        case 9:
        case 11: {
            console.log("30 днів");
            break;
        }
        case 2: {
            if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
                console.log("29 днів");
            } else {
                console.log("28 днів");
            }
            break;
        }
        default: {
            console.log("Невірний місяць");
            break;
        }
    }
}

// 9. Конвертер валют
{
    let amount = 10;
    let currency = "USD";

    switch (currency) {
        case "USD": {
            console.log(amount * 42 + " грн");
            break;
        }
        case "EUR": {
            console.log(amount * 49 + " грн");
            break;
        }
        case "PLN": {
            console.log(amount * 11 + " грн");
            break;
        }
        default: {
            console.log("Невідома валюта");
            break;
        }
    }
}

// 10. Меню ресторану
{
    let dish = "pizza";

    switch (dish) {
        case "pizza": {
            console.log("200 грн");
            break;
        }
        case "burger": {
            console.log("150 грн");
            break;
        }
        case "sushi": {
            console.log("300 грн");
            break;
        }
        case "pasta": {
            console.log("180 грн");
            break;
        }
        case "salad": {
            console.log("120 грн");
            break;
        }
        default: {
            console.log("Такої страви немає в меню");
            break;
        }
    }
}

// ==========================================
// 🔴 Рівень 3 — Hard (складний)
// ==========================================

// 11. Міні-гра «Вгадай число»
{
    let userNumber = 7;

    switch (true) {
        case userNumber === 7: {
            console.log("Ти вгадав!");
            break;
        }
        case userNumber >= 1 && userNumber <= 6: {
            console.log("Загадане число більше.");
            break;
        }
        case userNumber >= 8 && userNumber <= 10: {
            console.log("Загадане число менше.");
            break;
        }
        default: {
            console.log("Число поза діапазоном.");
            break;
        }
    }
}

// 12. Система ролей користувачів
{
    let role = "admin";

    switch (role) {
        case "admin": {
            console.log("Повний доступ.");
            break;
        }
        case "moderator": {
            console.log("Може видаляти коментарі.");
            break;
        }
        case "user": {
            console.log("Може переглядати контент.");
            break;
        }
        case "guest": {
            console.log("Може переглядати лише головну сторінку.");
            break;
        }
        default: {
            console.log("Доступ заборонено.");
            break;
        }
    }
}

// 13. Банківський термінал
{
    let balance = 1000;
    let action = "withdraw";
    let amount = 250;

    switch (action) {
        case "check": {
            console.log("Баланс:", balance, "грн");
            break;
        }
        case "deposit": {
            if (amount > 0) {
                balance = balance + amount;
                console.log("Рахунок поповнено. Баланс:", balance, "грн");
            } else {
                console.log("Помилка: сума повинна бути більшою за 0.");
            }
            break;
        }
        case "withdraw": {
            if (amount <= 0) {
                console.log("Помилка: сума повинна бути більшою за 0.");
            } else if (amount > balance) {
                console.log("Помилка: недостатньо коштів на рахунку.");
            } else {
                balance = balance - amount;
                console.log("Знято", amount, "грн. Залишок:", balance, "грн");
            }
            break;
        }
        default: {
            console.log("Помилка: невідома дія.");
            break;
        }
    }
}

// 14. Система оцінювання замовлення
{
    let status = "delivered";

    switch (status) {
        case "pending": {
            console.log("Очікує підтвердження.");
            break;
        }
        case "confirmed": {
            console.log("Замовлення підтверджено.");
            break;
        }
        case "processing": {
            console.log("Замовлення готується.");
            break;
        }
        case "shipped": {
            console.log("Замовлення відправлено.");
            break;
        }
        case "delivered": {
            console.log("Замовлення доставлено.");
            break;
        }
        case "cancelled": {
            console.log("Замовлення скасовано.");
            break;
        }
        default: {
            console.log("Невідомий статус замовлення.");
            break;
        }
    }
}

// 15. Міні-консольна гра RPG
{
    let playerClass = "warrior";
    let action = "special";

    switch (playerClass) {
        case "warrior": {
            switch (action) {
                case "attack": {
                    console.log("Warrior завдає фізичної шкоди.");
                    break;
                }
                case "defend": {
                    console.log("Warrior блокує удар щитом.");
                    break;
                }
                case "special": {
                    console.log("Warrior використовує потужний удар мечем!");
                    break;
                }
                default: {
                    console.log("Невідома дія.");
                    break;
                }
            }
            break;
        }
        case "mage": {
            switch (action) {
                case "attack": {
                    console.log("Mage використовує магічну атаку.");
                    break;
                }
                case "defend": {
                    console.log("Mage створює магічний щит.");
                    break;
                }
                case "special": {
                    console.log("Mage викликає вогняну бурю!");
                    break;
                }
                default: {
                    console.log("Невідома дія.");
                    break;
                }
            }
            break;
        }
        case "archer": {
            switch (action) {
                case "attack": {
                    console.log("Archer стріляє з лука.");
                    break;
                }
                case "defend": {
                    console.log("Archer швидко відскакує назад.");
                    break;
                }
                case "special": {
                    console.log("Archer випускає град стріл!");
                    break;
                }
                default: {
                    console.log("Невідома дія.");
                    break;
                }
            }
            break;
        }
        default: {
            console.log("Невідомий клас персонажа.");
            break;
        }
    }
}

// ==========================================
// ⭐ Додаткові завдання — Challenge
// ==========================================

// 16. Калькулятор (+, -, *, /, %, **)
{
    let a = 12;
    let b = 4;
    let op = "**";

    switch (op) {
        case "+": {
            console.log(a + b);
            break;
        }
        case "-": {
            console.log(a - b);
            break;
        }
        case "*": {
            console.log(a * b);
            break;
        }
        case "/": {
            if (b === 0) {
                console.log("Ділення на нуль неможливе");
            } else {
                console.log(a / b);
            }
            break;
        }
        case "%": {
            console.log(a % b);
            break;
        }
        case "**": {
            console.log(a ** b);
            break;
        }
        default: {
            console.log("Невідома операція");
            break;
        }
    }
}

// 17. Система вибору мови
{
    let lang = "ua";

    switch (lang) {
        case "ua": {
            console.log("Привіт!");
            break;
        }
        case "en": {
            console.log("Hello!");
            break;
        }
        case "pl": {
            console.log("Cześć!");
            break;
        }
        case "de": {
            console.log("Hallo!");
            break;
        }
        default: {
            console.log("Невідома мова");
            break;
        }
    }
}

// 18. Перевірка типу підписки
{
    let subType = "vip";

    switch (subType) {
        case "free": {
            console.log("Базовий доступ з рекламою.");
            break;
        }
        case "basic": {
            console.log("Доступ без реклами в HD якості.");
            break;
        }
        case "premium": {
            console.log("4K якість та офлайн-завантаження.");
            break;
        }
        case "vip": {
            console.log("Усі функції Premium + ранній доступ до новинок.");
            break;
        }
        default: {
            console.log("Невідомий тип підписки.");
            break;
        }
    }
}

// 19. Система замовлення таксі
{
    let tariff = "business";
    let km = 8;
    let rate = 0;

    switch (tariff) {
        case "economy": {
            rate = 10;
            console.log("Ціна за км: 10 грн");
            break;
        }
        case "comfort": {
            rate = 15;
            console.log("Ціна за км: 15 грн");
            break;
        }
        case "business": {
            rate = 25;
            console.log("Ціна за км: 25 грн");
            break;
        }
        default: {
            console.log("Невідомий клас автомобіля");
            break;
        }
    }

    if (rate > 0) {
        console.log("Вартість поїздки:", rate * km, "грн");
    }
}

// 20. Меню інтернет-магазину (категорія -> товар -> ціна)
{
    let category = "electronics";
    let product = "laptop";

    switch (category) {
        case "electronics": {
            switch (product) {
                case "phone": {
                    console.log("Смартфон: 18 000 грн");
                    break;
                }
                case "laptop": {
                    console.log("Ноутбук: 35 000 грн");
                    break;
                }
                case "headphones": {
                    console.log("Навушники: 2 500 грн");
                    break;
                }
                default: {
                    console.log("Товар не знайдено");
                    break;
                }
            }
            break;
        }
        case "clothes": {
            switch (product) {
                case "t-shirt": {
                    console.log("Футболка: 600 грн");
                    break;
                }
                case "hoodie": {
                    console.log("Худі: 1 400 грн");
                    break;
                }
                case "jeans": {
                    console.log("Джинси: 1 800 грн");
                    break;
                }
                default: {
                    console.log("Товар не знайдено");
                    break;
                }
            }
            break;
        }
        case "books": {
            switch (product) {
                case "js": {
                    console.log("Книга по JavaScript: 950 грн");
                    break;
                }
                case "novel": {
                    console.log("Роман: 450 грн");
                    break;
                }
                default: {
                    console.log("Товар не знайдено");
                    break;
                }
            }
            break;
        }
        default: {
            console.log("Невідома категорія");
            break;
        }
    }
}