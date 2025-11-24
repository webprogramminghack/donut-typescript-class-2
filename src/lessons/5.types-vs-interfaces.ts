type Person = {
  name: string;
  age: number;
  isProgrammer?: boolean;
  friends: string[];
  address: {
    street: string;
  };
};

const person: Person = {
  name: "John",
  age: 30,
  friends: ["Jane", "Jim"],
  address: {
    street: "123 Main St",
  },
};

interface Num = number;

const person1: Person = {
  name: "John",
  age: 30,
  friends: ["Jane", "Jim"],
  address: {
    street: "123 Main St",
  },
};

type Car = {
  brand: string;
  model: string;
  year: number;
};

const yourCar: Car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
};

interface Animal {
  name: string;
  age: number;
}

interface Dog extends Animal {
  breed: string;
}

const myDog: Dog = {
  name: "Buddy",
  age: 5,
  breed: "Golden Retriever",
};
