type Person = {
  readonly id: number;
  name: string;
  age: number;
};

const person: Person = { id: 1, name: "John", age: 30 };
person.id = 2;
person.name = "Jane";

type NumberArray = readonly number[];

const nums: NumberArray = [1, 2, 3];
nums.push(4);
nums[2] = 4;
nums[1] = 5;

const doubleNums = nums.map((num) => num * 2);
const sum = nums.reduce((acc, num) => acc + num, 0);
// mutate with sort
nums.sort((a, b) => a - b);

// type ReadOnlyFirstElement = [readonly string, number];
