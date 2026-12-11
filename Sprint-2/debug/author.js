// Predict and explain first...

// This program attempts to log out all the property values in the object.
// author is an bject, not an array. for . . .of cannot loop directly through an object.

// But it isn't working. Explain why first and then fix the problem
// By using object.values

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
