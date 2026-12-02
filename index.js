// TODO: Create a multiline string using template literals
const name = "Sam";
const course = "Web Development";

const message = `Hello ${name},

Welcome to the ${course} course.
This string spans multiple lines
without needing \n characters.`;

console.log(message);


// TODO: Create a function that uses template literals for HTML generation
function createCard(title, description, price) {
  return `<div class="card">
      <h2>${title}</h2>
      <p>${description}</p>
      <span class="price">R${price.toFixed(2)}</span>
    </div>`;
}

console.log(createCard("Laptop", "A fast, light laptop", 12999));

const products = [
  { title: "Laptop", description: "Fast and light", price: 12999 },
  { title: "Mouse", description: "Wireless mouse", price: 299 },
];
const html = `<section>${products
  .map(p => createCard(p.title, p.description, p.price))
  .join("")}</section>`;


// TODO: Convert regular functions to arrow functions


function add(a, b) {
  return a + b;
}
function square(n) {
  return n * n;
}
function greet(name) {
  return "hello, " + name;
}
function logMessage() {
  console.log("hi");
}


const addArrow = (a, b) => a + b;          
const squareArrow = n => n * n;            
const greetArrow = name => `hello, ${name}`;
const logMessageArrow = () => console.log("hi!"); 

const describe = (a, b) => {
  const total = a + b;
  return `the total is ${total}`;
};


// TODO: Use arrow functions with array methods
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
const total = numbers.reduce((sum, n) => sum + n, 0);
const firstOverFive = numbers.find(n => n > 5);
const hasNegative = numbers.some(n => n < 0);
const allPositive = numbers.every(n => n > 0);

numbers.forEach(n => console.log(`Number: ${n}`));


const result = numbers
  .filter(n => n % 2 !== 0)
  .map(n => n * n)
  .sort((a, b) => b - a);

console.log(doubled, evens, total, firstOverFive, result);