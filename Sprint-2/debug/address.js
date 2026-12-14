// Predict and explain first...
// The code will print 'My house number is undefined',
// because the template literal attempts to access the houseNumber property as if it were an array element.
// But this is not the correct way to access object properties.
// The correct syntax is to use dot notation or bracket notation without the extra brackets.

// This code should log out the houseNumber from the address object
// but it isn't working...
// Fix anything that isn't working

const address = {
  houseNumber: 42,
  street: "Imaginary Road",
  city: "Manchester",
  country: "England",
  postcode: "XYZ 123",
};

console.log(`My house number is ${address.houseNumber}`);
