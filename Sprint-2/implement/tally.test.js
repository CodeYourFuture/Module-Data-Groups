const tally = require("./tally.js");

/**
 * tally array
 *
 * In this task, you'll need to implement a function called tally
 * that will take a list of items and count the frequency of each item
 * in an array
 *
 * For example:
 *
 * tally(['a']), target output: { a: 1 }
 * tally(['a', 'a', 'a']), target output: { a: 3 }
 * tally(['a', 'a', 'b', 'c']), target output: { a : 2, b: 1, c: 1 }
 */

// Acceptance criteria:

// Given a function called tally
// When passed an array of items
// Then it should return an object containing the count for each unique item

// Given an empty array
// When passed to tally
// Then it should return an empty object
test("tally on an empty array returns an empty object", () => {
  expect(tally([])).toEqual({});
});

// Given an array with duplicate items
// When passed to tally
// Then it should return counts for each unique item
test("counts duplicate items", () => {
  expect(tally(["a", "a", "a"])).toEqual({ a: 3 });
  expect(tally(["a", "a", "b", "c"])).toEqual({ a: 2, b: 1, c: 1 });
});

test("counts a single item once", () => {
  expect(tally(["a"])).toEqual({ a: 1 });
});

// Given an invalid input like a string, a number, or no argument at all
// When passed to tally
// Then it should throw Error("tally requires an array")
test.each(["a", 42, null])("throws when passed invalid input", (value) => {
  expect(() => tally(value)).toThrow("tally requires an array");
});

test("throws when no argument is passed", () => {
  expect(() => tally()).toThrow("tally requires an array");
});

test("does not add item keys to Object.prototype", () => {
  const key = "__tallyPrototypeCheck__";
  const originalDescriptor = Object.getOwnPropertyDescriptor(Object.prototype, key);

  try {
    const result = tally([key]);

    expect(result[key]).toBe(1);
    expect(Object.hasOwn(Object.prototype, key)).toBe(false);
  } finally {
    if (originalDescriptor) {
      Object.defineProperty(Object.prototype, key, originalDescriptor);
    } else {
      delete Object.prototype[key];
    }
  }
});
