type User = {
  name: string;
  age: number;
};

const user: User = {
  name: "John",
  age: 30,
};

user.isAdmin = true;

type UserWithDynamicProperties = {
  name: string;
  age: number;
  [key: string]: any;
};

const user2: UserWithDynamicProperties = {
  name: "John",
  age: 30,
};

user2.isAdmin = true;
user2["role"] = "admin";

interface NumberDictionary {
  name: string;
  length: number;
  [index: string]: number;
}

interface StringArray {
  [index: number]: string;
}

const myArray: StringArray = ["Hello", "World"];
myArray[1] = "Hello";
myArray[2] = 1;

interface StringManipulator {
  (input: string): string;
  [key: string]: any;
}

type StringManipulator2 = (input: string) => string;

const toUpperCase: StringManipulator = (input) => input.toUpperCase();
toUpperCase.description = "Converts a string to uppercase";
