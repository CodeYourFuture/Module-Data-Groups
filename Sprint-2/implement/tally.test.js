const tally = require("./tally.js");

test("returns an empty object for an empty array", () => {
  expect(tally([])).toEqual({});
});

test("counts each unique item once", () => {
  expect(tally(["a", "b"])).toEqual({
    a: 1,
    b: 1,
  });
});

test("tallies repeated items accurately", () => {
  expect(tally(["a", "b", "a", "c", "a"])).toEqual({
    a: 3,
    b: 1,
    c: 1,
  });
});

test("throws an error when given something that is not an array", () => {
  expect(() => tally("aba")).toThrow("tally requires an array");
});
