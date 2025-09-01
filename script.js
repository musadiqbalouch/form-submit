// let numbers = [2, 4, 6, 8, 10];
// numbers.forEach((num) => {
//   console.log(num);
// });
// let fruits = ["apple", "banana", "mango", "orange"];
// fruits.forEach((fruit) => {
//   console.log(fruit, "is tasty");
// });
// let num = [1, 2, 3, 4, 5];
// let double = num.map((nu) => {
//   return nu * nu;
// });
// console.log(double);
// let names = ["Ali", "Sara", "Ahmed"];
// let student = names.map((nam) => {
//   return nam + " student";
// });
// console.log(student);

// let sum = [10, 20, 30, 40];
// let total = 0;
// sum.forEach((val) => {
//   total += val;
// });
// console.log(total);

// let numsquare = [3, 6, 9, 12];
// let square = numsquare.map((val) => {
//   return val * val;
// });
// console.log(square);
// let cities = ["Karachi", "Lahore", "Islamabad"];
// cities.forEach((city) => {
//   console.log("city name is ", city);
// });
// let marks = [50, 60, 70, 80];
// let doubleMarks = marks.map((mark) => {
//   return mark + 5;
// });
// console.log(doubleMarks);

// let words = ["hello", "world", "javascript"];
// let wordsinUppercase = words.map((word) => {
//   return word.toUpperCase();
// });
// console.log(wordsinUppercase);
// let prices = [100, 200, 300];
// prices.forEach((price) => {
//   console.log("price is ", price);
// });
// let numbers = [5, 10, 15, 20, 25];
// let total = 0;
// numbers.forEach((num) => {
//   if (num % 2 === 0) {
//     total += num;
//   }
// });
// console.log(total);
// let numbers = [2, 4, 6, 8];
// let str = numbers.map((num) => {
//   return "number is " + num;
// });
// console.log(str);
// let fruits = ["apple", "banana", "cherry"];
// let leng = fruits.map((fruit) => {
//   return fruit.length;
// });
// console.log(leng);
// let numbers = [1, 2, 3, 4, 5, 6];
// numbers.forEach((num) => {
//   if (num % 2 === 0) {
//     console.log(num);
//   }
// });
// let names = ["ali", "ahmed", "sara"];
// let a = names.map((name) => {
//   return name[0].toUpperCase() + name.slice(1);
// });
// console.log(a);
// let numbers = [10, 20, 30, 40];
// let rs = numbers.map((num) => {
//   return num + "rs";
// });
// console.log(rs);
// let marks = [45, 67, 89, 32];
// marks.forEach((mark) => {
//   if (mark > 50) {
//     console.log(mark);
//   }
// });
// let numbers = [2, 3, 4, 5];
// let fa = numbers.map((num) => {
//   let fact = 1;
//   for (let i = 1; i <= num; i++) {
//     fact = fact * i;
//   }
//   return fact;
// });
// console.log(fa);
// let sentences = ["i love js", "js is fun", "arrays are powerful"];
// let upper = sentences.map((sen) => {
//   return sen.toUpperCase();
// });
// console.log(upper);
// let pro = ["role"];

// let person = {
//   name: "musadiq",
//   age: 23,
//   city: "karachi",
//   ["role"]: "teacher",
// };
// console.log(person.name);
// person.age = 24;
// console.log(person);
// delete person.city;
// console.log(person);
// 'age' in person
// for (let key in person) {
//   console.log(key, ":", person[key]);
// }
// let student = {
//   name: "abdullah",
//   marks: {
//     math: 78,
//     english: 88,
//     science: 55,
//   },
// };
// console.log(student.marks.math);
// let calculator = {
//   sum: function (a, b) {
//     return a + b;
//   },
// };
// console.log(calculator.sum(2, 4));

// let color = "color";
// let car = {
//   brand: "toyota",
//   model: "Crown Rs turbo",
//   year: 2017,
//   ["color"]: "black",
// };
// console.log(car.brand);
// car.year = 2018;
// console.log(car);
// delete car.model;
// console.log("year" in car);

// for (let key in car) {
//   console.log(key, car[key]);
// }
// let books = {
//   page: {
//     page1: "title",
//     page2: "description",
//     page3: "about",
//   },
// };
// console.log(books.page.page2);
// let mathOps = {
//   sum: function (a, b) {
//     return a + b;
//   },
// };
// console.log(mathOps.sum(3, 3));
// input.addEventListener("input", function (detail) {
//   if (detail.data !== null) {
//     console.log(detail.data);
//   }
// });

// let input = document.querySelector("input");

// input.addEventListener("input", function (detail) {
//   if (detail.data !== null) {
//     console.log(detail.data );
//   }
// // });
// let sel = document.querySelector("select");
// let h1 = document.querySelector("h1");
// let target = sel.addEventListener("change", function (detail) {
//   h1.textContent = `${detail.target.value}  Device Selected`;
// });
// let h1 = document.querySelector("h1");
// window.addEventListener("keydown", function (detail) {
//   // h1.textContent =  detail.key;
//   // console.log(detail);
//   if (detail.key === " ") {
//     h1.textContent = "spc";
//   } else {
//     h1.textContent = detail.key;
//   }
// });
// let inp = document.getElementById("inp");
// let btn = document.getElementById("btn");
// btn.addEventListener("click", function () {
//   inp.click();
// });

// inp.addEventListener("change", function (detail) {
//   if (detail.target.value === null) {
//     btn.textContent = "Upload File";
//   } else {
//     btn.textContent = detail.target.files[0].name;
//   }
// });
let form = document.querySelector("form");
let input = document.querySelectorAll("input");
let main = document.querySelector("#main");
form.addEventListener("submit", function (detail) {
  detail.preventDefault();

  let card = document.createElement("div");
  card.classList.add("card");

  let profile = document.createElement("div");
  profile.classList.add("profile");

  let img = document.createElement("img");
  img.setAttribute("src", input[0].value);

  let h3 = document.createElement("h3");
  h3.classList.add("h3");
  h3.textContent = input[1].value;

  let h5 = document.createElement("h5");
  h5.classList.add("h5");
  h5.textContent = input[2].value;

  let p = document.createElement("p");
  p.classList.add("p");
  p.textContent = input[3].value;

  profile.appendChild(img);

  card.appendChild(profile);

  card.appendChild(h3);
  card.appendChild(h5);
  card.appendChild(p);

  main.appendChild(card);
});
