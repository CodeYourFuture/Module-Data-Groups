// Predict and explain first...
// The code will print 'bruschetta serves 2
// ingredients:
// [object Object]', 
// because the template literal is trying to print the entire recipe object instead of the ingredients array.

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
