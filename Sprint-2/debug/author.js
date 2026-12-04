// Predict and explain first...
// Prediction: I predicted this would print each value of the author object
// (Zadie, Smith, writer, 40, true), one per line.
// Explanation: the original loop was `for (const value of author)`. A
// for...of loop only works on iterable things like arrays and strings, and a
// plain object is not iterable, so it throws "TypeError: author is not iterable".
// Fix: Object.values(author) turns the object's values into an array, which
// for...of can loop over.

// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

for (const value of Object.values(author)) {
  console.log(value);
}
