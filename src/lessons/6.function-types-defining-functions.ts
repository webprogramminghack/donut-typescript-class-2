function printName(name: string, name2: string) {
  console.log(name, name2);
}

function sum(a: number, b: number): number {
  return a + b;
}

function sum2(a: number, b: number) {
  return a + b;
}

type Person = {
  name: string;
};

function printPerson(person: Person) {
  console.log(person);
}

printPerson({ name: "John", age: 30 });

const person = { name: "John", isProgrammer: true };
printPerson(person);
