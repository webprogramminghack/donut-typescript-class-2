console.log(typeof 1);

const person = {
  name: "John",
  age: 30,
};

type Person = typeof person;

const people: (typeof person)[] = [];

function greet(name: string) {
  return `Hello, ${name}`;
}

type FuncType = typeof greet;
// don't run the function
type FuncType2 = typeof greet('John');