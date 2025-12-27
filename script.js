/* =========================================================
   ლექცია — ობიექტები | დავალებები 
   წესები:
   - სადაც დავალებაში წერია "კონსოლზე გამოიტანეთ" -> console.log
   -  მხოლოდ 7.18 და 7.20 (DOM)
   ========================================================= */

/* ========== დავალება 7.1 ========== */
const months = {
  1: "January",
  2: "February",
  3: "March",
  4: "April",
  5: "May",
  6: "June",
  7: "July",
  8: "August",
  9: "September",
  10: "October",
  11: "November",
  12: "December",
};
console.log("დავალება 7.1");
console.log(months);

/* ========== დავალება 7.2 ========== */
const person72 = {
  სახელი: "ნატო",
  გვარი: "შონია",
  გენდერი: "მდედრობითი",
};
console.log("დავალება 7.2");
console.log(`${person72["სახელი"]} ${person72["გვარი"]} (${person72["გენდერი"]})`);

/* ========== დავალება 7.3 ========== */
const now = new Date();
const date73 = {
  day: now.getDate(),
  month: now.getMonth() + 1,
  year: now.getFullYear(),
};
console.log("დავალება 7.3");
console.log(
  `${String(date73.day).padStart(2, "0")}/${String(date73.month).padStart(2, "0")}/${date73.year}`
);

/* ========== დავალება 7.4 ========== */
const obj74 = {
  "11key": "მნიშვნელობა1",
  "key-8": "მნიშვნელობა2",
  key4: "მნიშვნელობა3",
};
console.log("დავალება 7.4");
console.log(obj74);

/* ========== დავალება 7.5 ========== */
const obj75 = {
  "9name": 10,
  key7: 20,
  "a-b": 30,
  "city 10": 40,
  city10: 50,
};
console.log("დავალება 7.5");
console.log(obj75);

/* ========== დავალება 7.6 ========== */
let products76 = {
  pr1: "ბანანი",
  pr2: "მარწყვი",
  pr3: "მსხალი",
  pr4: "მარწყვი",
  pr5: "ატამი",
  pr6: "საზამთრო",
  pr7: "მარწყვი",
};

for (const key in products76) {
  if (products76[key] === "მარწყვი") {
    products76[key] = "ალუბალი";
  }
}
console.log("დავალება 7.6");
console.log(products76);

/* ========== დავალება 7.7 ========== */
const car77 = {
  model: {
    manufacturer: "BMW",
    mark: "X6",
  },
  color: "black",
  is_left_hand_drive: false,
  number_of_doors: 5,
};
console.log("დავალება 7.7");
console.log(car77.model.manufacturer);
console.log(car77.color);

/* ========== დავალება 7.8 ========== */
car77.color = "white";
car77.is_left_hand_drive = true;

console.log("დავალება 7.8");
console.log(car77);

/* ========== დავალება 7.9 ========== */
let obj79 = { a: 7, b: 8, c: 9 };
for (const key in obj79) {
  obj79[key] = obj79[key] ** 2;
}
console.log("დავალება 7.9");
console.log(obj79);

/* ========== დავალება 7.10 ========== */
const book710 = {
  title: "JavaScript: The Definitive Guide",
  author: "David Flanagan",
  publisher: "O'Reilly Media",
  year_of_publication: 2011,
};

console.log("დავალება 7.10");
console.log("keys:", Object.keys(book710));
console.log("values:", Object.values(book710));

/* ========== დავალება 7.11 ========== */
const book711 = {
  title: "JavaScript: The Definitive Guide",
  author: "David Flanagan",
};

const year711 = { year_of_publication: 2011 };
const mergedBook711 = { ...book711, ...year711 };

console.log("დავალება 7.11");
console.log(mergedBook711);

/* ========== დავალება 7.12 ========== */
const user712 = {
  userName: "superadmin",
  password: "Godzilla",
};

const { userName: username, password } = user712;

console.log("დავალება 7.12");
console.log(username);
console.log(password);

/* ========== დავალება 7.13 ========== */
function canEnrollToCourse(student) {
  return student.paydVolum >= 1125;
}

const student713 = {
  studentName: "პეტრე მგელაძე",
  paydVolum: 700,
};

console.log("დავალება 7.13");
console.log(canEnrollToCourse(student713));

/* ========== დავალება 7.14 ========== */
function getTotalAmount(purchases) {
  let sum = 0;
  for (let i = 0; i < purchases.amountPaid.length; i++) {
    sum += purchases.amountPaid[i];
  }
  return sum;
}

const purchases714 = {
  foods: ["Apples", "Bananas", "Eggs", "Cucumber", "Cheese"],
  amountPaid: [4, 6, 4, 12, 15],
  date: "27/11/2021",
};

console.log("დავალება 7.14");
console.log(getTotalAmount(purchases714));

/* ========== დავალება 7.15 ========== */
function getFullModelOfCar(car) {
  return `${car.manufacturer.name} ${car.model}`;
}

const car715 = {
  manufacturer: {
    name: "BMW",
    location: "Munich, Germany",
    year_of_establish: 1916,
  },
  model: "X6",
  color: "black",
  is_left_hand_drive: false,
  number_of_doors: 5,
};

console.log("დავალება 7.15");
console.log(getFullModelOfCar(car715));

/* ========== დავალება 7.16 ========== */
function getTotalPrice(purchases) {
  let sum = 0;
  for (let i = 0; i < purchases.length; i++) {
    sum += purchases[i].price;
  }
  return sum;
}

const purchases716 = [
  { item: "hammer", price: 22 },
  { item: "screwdriver", price: 17 },
  { item: "nails", price: 8 },
];

console.log("დავალება 7.16");
console.log(getTotalPrice(purchases716));

/* ========== დავალება 7.17 ========== */
function getAveragePrice(purchases) {
  if (purchases.length === 0) return 0;
  return getTotalPrice(purchases) / purchases.length;
}

console.log("დავალება 7.17");
console.log(getAveragePrice(purchases716));

/* ========== დავალება 7.18 (DOM) ========== */
const product718 = {
  weight: 0.5,
  quantity: 3,
  price: 1299,
  photo: "apple_product.png",
};

const keysUl = document.getElementById("keys");
const valuesUl = document.getElementById("values");
const pairsUl = document.getElementById("pairs");

Object.keys(product718).forEach((key) => {
  const li = document.createElement("li");
  li.textContent = key;
  keysUl.appendChild(li);
});

Object.values(product718).forEach((value) => {
  const li = document.createElement("li");
  li.textContent = String(value);
  valuesUl.appendChild(li);
});

Object.entries(product718).forEach(([key, value]) => {
  const li = document.createElement("li");
  li.textContent = `${key}: ${value}`;
  pairsUl.appendChild(li);
});

/* ========== დავალება 7.19 ========== */
const person719 = {
  firstName: "ნათია",
  age: 30,
};

person719.sayHello = function () {
  return `გამარჯობა ${this.firstName}`;
};

console.log("დავალება 7.19");
console.log(person719.sayHello());

/* ========== დავალება 7.20 (DOM) ========== */
const product720 = {
  weight: 0.5,
  quantity: 3,
  price: 1299,
  photo: "apple_product.png",
  onstock() {
    if (this.quantity === 0) return "მარაგი ამოიწურა";
    return `მარაგში არის ${this.quantity} პროდუქტი`;
  },
};

const host = document.getElementById("productCard");

const card = document.createElement("div");
card.className = "product";

const img = document.createElement("img");
img.className = "product-img";
img.src = product720.photo;
img.alt = "product";
img.onerror = () => img.remove();

const body = document.createElement("div");
body.className = "product-body";

const title = document.createElement("h3");
title.className = "product-title";
title.textContent = "product";

const meta = document.createElement("div");
meta.className = "meta";

function addRow(k, v) {
  const row = document.createElement("div");
  row.className = "row";

  const left = document.createElement("div");
  left.className = "k";
  left.textContent = k;

  const right = document.createElement("div");
  right.className = "v";
  right.textContent = v;

  row.appendChild(left);
  row.appendChild(right);
  meta.appendChild(row);
}

addRow("weight", String(product720.weight));
addRow("quantity", String(product720.quantity));
addRow("price", String(product720.price));

const stock = document.createElement("div");
stock.className = "stock";
stock.textContent = product720.onstock();

body.appendChild(title);
body.appendChild(meta);
body.appendChild(stock);

card.appendChild(img);
card.appendChild(body);
host.appendChild(card);

/* ========== დავალება 7.21 ========== */
function changeProperty(key, value, obj) {
  obj[key] = value;
}

const student721 = {
  studentName: "პეტრე მგელაძე",
  paydVolum: 700,
};

changeProperty("studentName", "როინი ვეკუა", student721);
changeProperty("paydVolum", 900, student721);

console.log("დავალება 7.21");
console.log(student721);
