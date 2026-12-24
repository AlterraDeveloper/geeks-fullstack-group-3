// for..of
// for
// while
// do..while
// for..in

let test = Object.create(null);
let test2 = {};

let array = [];
let array2 = Array.of();

console.log(test, test2, array, array2);

const bankOperations = [1000, -500, 7000, -1400, -520, 15000, -5700, -1500];

const statement = {
  incomesCount: 0,
  outcomesCount: 0,
  incomesTotal: 0,
  outcomesTotal: 0,
  balance: 0,
  sign: "YE*V(WEe09v8w9ewewvue8w789",
};
console.log("Before:", statement);
console.log("Before:", String(statement));
console.log("Before:", JSON.stringify(statement));

for (const amount of bankOperations) {
  if (amount > 0) {
    statement.incomesCount++;
    statement.incomesTotal += amount;
  } else {
    statement.outcomesCount++;
    statement.outcomesTotal += Math.abs(amount);
  }

  statement.balance += amount;
}

statement.totalCount = bankOperations.length;

delete statement.test;
console.log("After", statement);

let studentVisits = [1, 1, 1, 0, "online", "online", "online", "online"];

for (let i = 0; i < studentVisits.length; i++) {
  let message = "Студент на " + (i + 1) + " уроке ";
  let visit = studentVisits[i];
  switch (visit) {
    case 1:
      message += "был в офисе";
      break;
    case "online":
      message += "подключился онлайн";
      break;
    case 0:
      message += "не был";
      break;
  }
  console.log(message);
}

for (let i = 1; i <= 5; i++) {
  console.log("Попытка №" + i);
  //
  //
  // timeout 1 sec
}

const students = ["Акыл", "Айтурган", "Андрей", "Эрбол", "Азамат", "Бегимай"];
//                  0          1         2         3         4         5
const group1 = [];
const group2 = [];

for (let i = 0; i < students.length; i++) {
  if (i % 2 === 0) {
    // group1.push(students[i]);
    group1[group1.length] = students[i];
  } else {
    group2.push(students[i]);
  }
}

console.log(group1, group2);

const numbers = [10, 20, 0, 30, 40, 0, 50, 0, 0, 0, 60];
const reverse = [];

console.log("numbers", numbers);

while (numbers.length > 0) {
  const item = numbers.pop();
  if(item === 0) continue;
//   if (item === 30) break;
  reverse.push(item);
}

console.log("reverse", reverse);
