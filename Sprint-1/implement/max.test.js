/* Find the maximum element of an array of numbers

In this kata, you will need to implement a function that find the largest numerical element of an array.

E.g. max([30, 50, 10, 40]), target output: 50
E.g. max(['hey', 10, 'hi', 60, 10]) throws Error("findMax requires an array of numbers") (max can't compare non-numerical elements, so it shouldn't guess)

You should implement this function in max.js, and add tests for it in this file.

We have set things up already so that this file can see your function from the other file.
*/

const findMax = require("./max.js");

// Given an empty array
// When passed to the max function
// Then it should return -Infinity
// Delete this test.todo and replace it with a test.
test("given an empty array, returns -Infinity", () => {
  expect(findMax([])).toEqual(-Infinity);
});

// Given an array with one number
// When passed to the max function
// Then it should return that number
test("given an array with one number, returns that number", () => {
  const list = [1];
  const result = findMax(list);
  expect(result).toEqual(1);
});

// Given an array with both positive and negative numbers
// When passed to the max function
// Then it should return the largest number overall
test("given an array with positive and negative numbers, returns the largest number", () => {
  const list = [1, -9, 7, -5];
  const result = findMax(list);
  expect(result).toEqual(7);
});

// Given an array with just negative numbers
// When passed to the max function
// Then it should return the closest one to zero
test("given an array with negative numbers, returns closest one to zero", () => {
  const list = [-1, -9, -7, -5];
  const result = findMax(list);
  expect(result).toEqual(-1);
});

// Given an array with decimal numbers
// When passed to the max function
// Then it should return the largest decimal number
test("given an array with decimal numbers, returns the largest decimal number", () => {
  const list = [1.1, 0.9, 4.7, 1.5];
  const result = findMax(list);
  expect(result).toEqual(4.7);
});

// Given an array containing a value that isn't a number
// When passed to the max function
// Then it should throw Error("findMax requires an array of numbers")
test("given an array with non-numbers, returns, findMax requires an array of numbers", () => {
  expect(() => findMax(["a", "l", "k"])).toThrow(
    new Error("findMax requires an array of numbers")
  );
});

// Given something that isn't an array at all, such as "hey", 42 or no argument
// When passed to the max function
// Then it should throw Error("findMax requires an array of numbers")
test("given a non-array, returns, findMax requires an array of numbers", () => {
  expect(() => findMax("a", "", 7, "kilo")).toThrow(
    new Error("findMax requires an array of numbers")
  );
});
