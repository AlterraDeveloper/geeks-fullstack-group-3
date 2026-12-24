/*
let name = "Test";
var document = "my passport";

console.log("My name:", name);
console.log("My document:", document);
*/

// Data types - Типы данных

// 1. String - строка
// 2. Number - число
// 3. Boolean - Булевая (логическая) переменная true(1) false(0)
// 4. undefined
// 5. null
// 6. object

let myName = "Evgeniy";

let myAge = 18;
const stepsGoal = 10_000;
let stepsCount = 19_500;
let calories = 355;

let cloudSyncEnabled = true;
// Сравнения - > < >= <= == === != !==
let goalCompleted = stepsCount >= stepsGoal;

// Условия - conditions

if (stepsCount >= stepsGoal) {
    console.log("✅ Цель в " + stepsGoal + " шагов достигнута");
} else {
    let stepsToGoal = stepsGoal - stepsCount;
    console.log("Осталось пройти " + stepsToGoal + " шагов до цели");
}


// if (stepsCount < stepsGoal) {
//   let stepsToGoal = stepsGoal - stepsCount;
//   console.log("Осталось пройти " + stepsToGoal + " шагов до цели");
// }

console.log("true + false = ", true + false); // true false 1 error


// falsy: false 0 NaN "" '' null undefined
