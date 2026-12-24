var userAge;
var userHeight;
var userWeight
var cloudSyncEnabled;


// Переменные - variables

// keywords - ключевые слова
// camel case

// ECMAScript = JavaScript 
// ES 5
// ES 6+

// Data types - Типы данных

// 1. String - строка
// 2. Number - число
// 3. Boolean - Булевая (логическая) переменная true(1) false(0)
// 4. undefined
// 5. null
// 6. object


console.log("My name:", userFullName);
var userFullName = "Evgeniy";
var userAge = 18;
var userHeight = 177;
var userWeight = 75;
var cloudSyncEnabled = true;

let stepsCount = 9587;
let kmCount = 4.23;
let caliroesCount = 388;

const stepsGoal = 10_000;
// stepsGoal = 5_000; ERROR
let stepsGoalCompleted = false;

let bicycleTraining = null;
let swimmingTraining; // undefined

let runningTraining = {
    distance: 5.5,
    time: "00:42:35",
    calories: 450,
    averagePulse: 90
}


stepsCount += 400; // stepsCount = stepsCount + 400;
kmCount = stepsCount * 0.5 / 1000;

userAge = "18 years 5 months"


console.log("- My Fitness App -")


console.log("My steps:", stepsCount);
console.log("Kilometers:", kmCount);
console.log("Calories:", caliroesCount);