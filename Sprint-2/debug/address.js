// Predict and explain first...
// I predict the output will be 'My house number is 42'
// because address.houseNumber accesses the houseNumber property in the object, which has a value of 42.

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
