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

// a) What did the original implementation return for { a : 1 }?
// { key: 1 }
// b) What did the original implementation return for { a: 1, b: 2 }?
// { key: 2 }
// c) What is the target return value when invert is called with {a : 1, b: 2}
// {"1": "a", "2": "b"}
// c) What does Object.entries return? Why is it needed in this program?
// Object.entries returns an array of a given object's own enumerable string-keyed property [key, value] pairs. 
// It is needed in this program to iterate over the key-value pairs of the input object so that we can swap them and create a new inverted object.
// d) Explain why the original return value was different from the target output
// The original implementation assigned each value to the literal "key" property, overwriting it on every iteration. It needed to use each value as the new property name and the original key as its value.
// e) Fix the implementation of invert (and write tests to prove it's fixed!)
