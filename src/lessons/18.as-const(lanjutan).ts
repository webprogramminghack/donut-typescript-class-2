let a = 1;
const b = 1; // literal type

let c = 1 as const;

const nums1 = ["1", "2", "3"];
const nums2 = ["1", "2", "3"] as const;

const x = nums2[1];

const SKILL_LEVELS = ["Beginner", "Intermediate", "Expert"] as const;

type Person = {
  skillLevel: (typeof SKILL_LEVELS)[number];
};

SKILL_LEVELS.forEach((skillLevel) => console.log(skillLevel));

const person = {
  name: "John",
  age: 28,
  address: {
    street: "123 Main St",
  },
} as const;

person.name = "Jane";
person.address.street = "456 Main St";

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
};

type CarKeys = keyof typeof car;

type Person2 = {
  name: string;
  age: number;
  hobbies: string[];
};

type Person2Keys = keyof Person2;
