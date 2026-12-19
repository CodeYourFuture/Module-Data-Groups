// Predict and explain first...
// This code will throw a TypeError because author is an object, and objects aren't directly iterable in a for...of loop.
// for...of works with iterable values like arrays.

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
