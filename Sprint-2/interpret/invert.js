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
// {1: "a"}
// b) What is the current return value when invert is called with { a: 1, b: 2 }
//{"1": "a", "2": "b"}
// c) What is the target return value when invert is called with {a : 1, b: 2}
// {"1": "a", "2": "b"}
// c) What does Object.entries return? Why is it needed in this program?
// Object.entries returns an array of a given object's own enumerable string-keyed property [key, value] pairs. 
// It is needed in this program to iterate over the key-value pairs of the input object so that we can swap them and create a new inverted object.
// d) Explain why the current return value is different from the target output
// The current return value is different from the target output because the original implementation of invert was not correctly swapping the keys and values. 
// It may have been returning the original object or not handling the key-value pairs properly. The corrected implementation uses Object.entries to iterate over the key-value pairs and constructs a new object with the keys and values swapped, resulting in the desired output.
// e) Fix the implementation of invert (and write tests to prove it's fixed!)
