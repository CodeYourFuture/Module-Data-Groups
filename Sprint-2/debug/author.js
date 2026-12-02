// Predict and explain first...
// The code is attempting to iterate over the `author` object using a `for...of` loop. 
// However, `for...of` is designed to work with iterable objects, such as arrays or strings, and not with plain objects. 
// Since `author` is a plain object, the loop will throw a TypeError because it cannot be iterated in this way.

// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

for (const [key, value] of Object.entries(author)) {
  console.log(`${key}: ${value}`);
}
