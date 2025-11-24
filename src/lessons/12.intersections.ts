// type Person = {
//   name: string;
//   age: number;
// };

// type PersonWithId = Person & { id: string };

// const person: PersonWithId = {
//   name: "John",
//   age: 30,
//   id: "123",
// };

interface Person {
  name: string;
  age: number;
}

interface PersonWithId extends Person {
  id: string;
}

const person: PersonWithId = {
  name: "John",
  age: 30,
  id: "123",
};

type Profile = number & { id: string };

const profile: Profile = 123;
const profile: Profile = { id: "123" };

type Location = { id: string } & { id: number };

const location: Location = {
  id: "123",
};

const location: Location = {
  id: 123,
};
