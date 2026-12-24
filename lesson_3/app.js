let clientAge = 18;
let clientHeight = 177;
let clientWeight = 75;

let clientSex = 2; // 1 - Ж, 2 - М

let baseCalories = 0;

if (clientSex === 1) {
    baseCalories = 10 * clientWeight + 6.25 * clientHeight - 5 * clientAge - 161;
} else if (clientSex === 2) {
    baseCalories = 10 * clientWeight + 6.25 * clientHeight - 5 * clientAge + 5;
}
baseCalories = Math.round(baseCalories);

console.log("Базовый расчет калорий:", baseCalories);

let calories = 0;
let activityLevel = "medium"; // Low | Medium | High
let activityText = "";
let activityCoeff = 0;

// if..else
if (activityLevel.trim().toLowerCase() === "low") {
    activityCoeff = 1.2;
    activityText = "низкая";
} else if (activityLevel.trim().toLowerCase() === "medium") {
    activityCoeff = 1.5;
    activityText = "умеренная";
} else if (activityLevel.trim().toLowerCase() === "high") {
    activityCoeff = 1.85;
    activityText = "высокая";
}

// += -= *= /= %= **=

calories = Math.round(baseCalories * activityCoeff);

console.log("Ваша активность:", activityText, ". Вам необходимо ", calories, " калорий в день");

// switch..case
switch (activityLevel.trim().toLowerCase()) {
    case "низкая":
    case "low":
        activityCoeff = 1.2;
        activityText = "низкая";
        break;
    case "medium":
        activityCoeff = 1.5;
        activityText = "умеренная";
        break;
    case "high":
        activityCoeff = 1.85;
        activityText = "высокая";
        break;
}

// && ||


let weekday = 1;  // 1 - Понед .... 7 - Воскр.

if (weekday === 1 || weekday === 4) {
    console.log("Сегодня тренировка по бегу");
} else if (weekday === 2 || weekday === 5) {
    console.log("Сегодня тренировка по плаванию");
} else if (weekday === 3 || weekday === 6) {
    console.log("Сегодня у тебя вело-заезд");
} else if (weekday === 7) {
    console.log("Сегодня выходной, можешь расслабиться!")
} else {
    console.log("Неизвестный день недели")
}

switch (weekday) {
    case 1:
    case 4:
        console.log("Сегодня тренировка по бегу");
        break;
    case 2:
    case 5:
        console.log("Сегодня тренировка по плаванию");
        break;
    case 3:
    case 6:
        console.log("Сегодня у тебя вело-заезд");
        break;
    case 7:
        console.log("Сегодня выходной, можешь расслабиться!");
        break;
    default:
        console.log("Неизвестный день недели")
}

let ageGroup = null;

if(clientAge > 0 && clientAge < 18){
    ageGroup = "Дети";
} else if(clientAge >= 18 && clientAge < 65){
    ageGroup = "Взрослые"
} else if(clientAge >= 65 && clientAge <= 120) {
    ageGroup = "Пенсионеры"
} else {
    ageGroup = "Неизвестно"
}



console.log(ageGroup)







