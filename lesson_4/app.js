// массивы, объекты и циклы

let clientName = "Evgeniy";
let clientSurname = "Kiselev";
let clientEmail = "evgeniy.kiselev@gmail.com";
let clientPhone = "996 555 112233";

let clientHeight = 180;
let clientWeight = 80;
let clientAge = 18;
let clientSex = true; // true - Муж. false - Жен.

let clientProfile = {
  // key, field, property: value
  // ключ, поле, свойство: значение
  name: "Evgeniy",
  surname: "Kiselev",
  email: "evgeniy.kiselev@gmail.com",
  phone: null,
  agreeWithTerms: true,

  healthInfo: {
    height: 180,
    weight: 80,
    age: 18,
    sex: false,
  },
};

console.log(typeof clientProfile);

if (clientProfile.healthInfo.sex) {
  console.log(
    "Мужчина (" +
      clientProfile.healthInfo.age +
      " лет) Рост: " +
      clientProfile.healthInfo.height +
      " см, Вес: " +
      clientProfile.healthInfo.weight +
      " кг.",
  );
} else {
  console.log(
    "Женщина (" +
      clientProfile.healthInfo.age +
      " лет) Рост: " +
      clientProfile.healthInfo.height +
      " см, Вес: " +
      clientProfile.healthInfo.weight +
      " кг.",
  );
}

// тернарный оператор: условие ? значение_1 : значение_2
console.log(
  clientProfile.healthInfo.sex
    ? "Мужчина"
    : "Женщина" +
        " (" +
        clientProfile.healthInfo.age +
        " лет) Рост: " +
        clientProfile.healthInfo.height +
        " см, Вес: " +
        clientProfile.healthInfo.weight +
        " кг.",
);

console.log(
  "Согласен с условиями приложения: " +
    (clientProfile.agreeWithTerms ? "Да" : "Нет"),
);

const fullstackGroup03 = {
  0: "Akyl",
  1: "Aiturgan",
  2: "Andrey",
  3: "Erbol",
  4: "Azamatbek",
  // .....
};

const fullstackGroup03_array = [
  "Akyl",
  "Aiturgan",
  "Andrey",
  "Erbol",
  "Azamatbek",
];

console.log(clientProfile["email"]);
console.log(clientProfile.email);

fullstackGroup03[3] = "Replace";
fullstackGroup03_array[3] = "Replace";

// fullstackGroup03 = 0; error
fullstackGroup03[5] = "Begimai";
// fullstackGroup03_array = []; error

console.log(fullstackGroup03["3"]);
console.log(fullstackGroup03_array[3]);
console.log("В группе " + fullstackGroup03_array.length + " студентов");

console.log("fullstackGroup03 => ", typeof fullstackGroup03);
console.log("fullstackGroup03_array => ", typeof fullstackGroup03_array);

let studentVisits = [1, 1, 1, 0, "online", "online", "online", "online"];

let studentVisitsTotal = 0;

// for..of
// for
// for..in
// while
// do..while

// for (const visit of studentVisits) {
//   if (visit === 1 || visit === "online") {
//     studentVisitsTotal++;
//   }
// }

for (let i = 0; i < studentVisits.length; i++) {
    const visit = studentVisits[i];
    if (visit === 1 || visit === "online") {
        studentVisitsTotal++;
    }
}
console.log("Посещений: ", studentVisitsTotal);
