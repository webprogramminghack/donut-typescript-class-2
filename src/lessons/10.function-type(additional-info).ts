function sumWithCallback(a: number, b: number, cb: Function) {
  return cb(a + b);
}

sumWithCallback(1, 2, (result) => console.log(result));

function sumWithCallback2(a: number, b: number, cb: (result: number) => void) {
  return cb(a + b);
}

sumWithCallback2(1, 2, (result) => console.log(result));

type SumCallback = (result: number) => void;

function sumWithCallback3(a: number, b: number, cb: SumCallback) {
  return cb(a + b);
}

sumWithCallback3(1, 2, (result) => console.log(result));

document
  .querySelector("#app")!
  .addEventListener("click", (event) => console.log(event));

function sumWithCalback4(a: number, b: number, cb: SumCallback) {
  return cb(a + b);
}

const callback = (result: number) => console.log(result);

sumWithCalback4(1, 2, callback);

const eventListenerCallback = (event: Event) => console.log(event.target);

// Example 1: Using addEventListener
document
  .querySelector("#app")!
  .addEventListener("click", eventListenerCallback);

// Example 2: Passing a callback with a parameter to Array.prototype.forEach
const items = [1, 2, 3];
items.forEach((item) => {
  console.log("Item:", item); // item is the parameter
});
const doubleValue = items.map((item) => item * 2);
