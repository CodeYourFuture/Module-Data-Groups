// Predict and explain first...
// Prediction: I predicted this would print "My house number is undefined".
// Explanation: address is an object, not an array. Values in an object are read
// by their key name (address.houseNumber), not by a number position. So
// address[0] looks for a key called "0", which does not exist, and gives undefined.
// Fix: use address.houseNumber to read the value 42.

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
