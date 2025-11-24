let b: number[];
b = [1, 2, 3];

b.push(1, 2);
b.push("hello");

const d = [1, 2, 3];
d.push(4);
d.push("hello");

const e = [1, 2, 3] as const;
e.push(1, 2, 3);
