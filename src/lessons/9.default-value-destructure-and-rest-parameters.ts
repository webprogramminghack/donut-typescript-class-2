// type Options = { debugMode: boolean };

// function printNameAndAge(name: string, { debugMode }: Options = {}) {
//   console.log(name, debugMode);
// }

// printNameAndAge("John");

type Options = { debugMode?: boolean };

function printNameAndAge(name: string, { debugMode = false }: Options = {}) {
  console.log(name, debugMode);
}

printNameAndAge("John");

// : id reserved as alias so we can't add data type while destructuring
function printNameAndAge2(
  name: string,
  { debugMode: boolean, indentLevel: number } = {}
) {
  console.log(name, debugMode, indentLevel);
}

function printNameAndAge3(
  name: string,
  { debugMode, indentLevel }: { debugMode?: boolean; indentLevel?: number } = {}
) {
  console.log(name, debugMode, indentLevel);
}

type Option = { debugMode?: boolean; indentLevel?: number };

function printNameAndAge4(
  name: string,
  { debugMode, indentLevel }: Option = {}
) {
  console.log(name, debugMode, indentLevel);
}

function sum(...numbers: number[]) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

sum(1, 2, 3, 4, 5);
sum(1, 2, 3, 4, "hello");

function sumNumbers(a: number, b: number) {
  return a + b;
}

sumNumbers(1, 2);
sumNumbers(1, 2, 3, 4, 5);
