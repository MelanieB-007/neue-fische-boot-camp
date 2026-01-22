// 1. Using the "console"
console.clear();
console.log("Hello World!");

// v-- console Object
console.log("Hello Pirates!");
//      ^-- Funktion in dem console Object
console.error("Something bad happened...");

// 2. How to store intermediate values in memory
var studentName = "Sergey"; // Dont do this!!!
console.log(studentName);

// Var is outdated instead use const or let
// Const / Let variables are "block scoped"

const studentName2 = "Frank"; // constant - cannot be changed
let studentName3 = "Elena"; // can be "reassigned"
console.log(studentName2);

let counter = 0; // create a new variable counter
console.log(counter);

counter = counter + 1; // reassign a value to the existing variable counter
console.log(counter);

const string = "Hello :)";
const number = 1234;
const boolean = true; // can only be true or false
const notAValue = null; // indicates a not existing value
const notDefined = undefined; // default value if something is not found

const array = [1234, 3, 7];
const object = {
  id: "1234",
  userName: "Bob Ross",
};

const test = "This is a test message.";
console.log(test);
console.log("test");

{
  const test = "This is a block message.";
  console.log(test);
}

console.log(test);

// 3. simple arithmetic

const addResult = 1 + 1;
const subtractResult = 1 - 1;
const multiplyResult = 1 * 1;
const divideResult = 1 / 1;
const remainderResult = 35 % 12; // 11

let myCounter = 1;
console.log(myCounter);

myCounter = myCounter + 1;
console.log(myCounter);

myCounter += 1;
console.log(myCounter);

myCounter++;
console.log(myCounter);
