// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

module.exports = invert;

// a) What is the current return value when invert is called with { a : 1 }
// { key: 1} > This is because the function assigns the value 1 to a property called key.

// b) What is the current return value when invert is called with { a: 1, b: 2 }
// { key: 2} > This happens because both values are assigned to the same property called key. The second value overwrites the first one.

// c) What is the target return value when invert is called with {a : 1, b: 2}
// {
//   1: "a",
//   2: "b" }

// c) What does Object.entries return? Why is it needed in this program?
// Object.entries() converts an object into an array of key-value pairs.
// We need this because it allows us to access both keys and values using a for...of loop. We need it so we can swap them around.

// d) Explain why the current return value is different from the target output
//JavaScript key as the literal property name instead of using the actual key stored in the variable. invertObj[value]= key;> uses the original value a the new key and the original key as the new value.

// e) Fix the implementation of invert (and write tests to prove it's fixed!)
