type Person = {
  name: string;
  age: number;
};

type PersonKeys = keyof Person;

function getValue(person: Person, key: keyof Person) {
  return person[key];
}

const age = getValue({ name: "John", age: 30 }, "age");

type NumberArray = number[];
type NumberArray2 = Array<number>;

type Keys = keyof NumberArray;
type Keys2 = keyof NumberArray2;

type Mapish = { [k: string]: boolean };
type C = keyof Mapish;

const mapish: Mapish = { 1: true };
