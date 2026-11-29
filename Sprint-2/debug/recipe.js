// Predict and explain first...
// First prediction was that the ingredients would be returned on one line because they appear on the same line in the object
// The 2nd prediction, an error will be returned because 'ingredients as an object's attribute was missing from console log

// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

console.log(`${recipe.title} serves ${recipe.serves}
  ingredients:
${recipe.ingredients.join("\n")}`);
