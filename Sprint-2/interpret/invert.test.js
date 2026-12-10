const invert = require("./invert.js");

//Test 1: Invert an object with one key-value pair
test("invert an object with a one key-value pair", () => {
  expect(invert({ a: 1 })).toEqual({
    1: "a",
  });
});

//Test 2: Invert an object with multiple key-value pairs
test("invert an object with multiple key-value pairs", () => {
  expect(invert({ a: 1, b: 2 })).toEqual({
    1: "a",
    2: "b",
  });
});

//Test 3: Invert an empty object
test("invert an empty object ", () => {
  expect(invert({})).toEqual({});
});
