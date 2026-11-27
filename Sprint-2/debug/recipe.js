// Predict and explain first...
// It will print the title abd servings, but the ingredients won't display properly. Instead, it will show [object Object] because ${recipe} is trying to print the whole object.

// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

console.log(`${recipe.title} serves ${recipe.serves}
  ingredients:`);

for (const ingredient of recipe.ingredients) {
  console.log(ingredient);
}
