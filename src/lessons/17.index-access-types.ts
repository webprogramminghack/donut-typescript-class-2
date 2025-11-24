type Person = {
  name: string;
  skillLevel: "Beginner" | "Intermediate" | "Expert";
};

const person: Person = {
  name: "John",
  skillLevel: "Expert",
};

function printSkillLevel(skillLevel: Person["skillLevel"]) {
  console.log(skillLevel);
}

// we want to have this data structure
// type PeopleGroupedBySkillLevel = {
//   [index: string]: Person[];
// };

// const groupBySkills1: PeopleGroupedBySkillLevel = {
//   Newbie: [person],
//   Beginner: [person],
//   Intermediate: [person],
//   Expert: [person],
//   Master: [person],
// };

// you should do this instead

type PeopleGroupedBySkillLevel = {
  [index in Person["skillLevel"]]: Person[];
};

const groupBySkills1: PeopleGroupedBySkillLevel = {
  Beginner: [person],
  Intermediate: [person],
  Expert: [person],
};

// [number] will give us the type of the elements in the array
type Car = {
  brand: string;
  model: string;
  year: number;
};

type CarArray = Car[];
type CarType = CarArray[number];

const a = ["hello", "world", true];
type A = (typeof a)[number];

const personArray = [
  { name: "Alice", age: 15 },
  { name: "Bob", age: 20 },
  { name: "Charlie", age: 25 },
];

type PersonArrayValuesType =
  (typeof personArray)[number][keyof (typeof personArray)[number]];

type ThePerson = (typeof personArray)[number];
type PersonKeysValue = ThePerson[keyof ThePerson];
