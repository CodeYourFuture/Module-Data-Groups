function calculateMean(list) {
  if (!Array.isArray(list)) {
    throw new Error("calculateMean requires an array of numbers");
  }
  if (list.length === 0) {
    throw new Error("calculateMean requires a non-empty array");
  }

  let total = 0;
  for (const item of list) {
    if (typeof item !== "number") {
      throw new Error("calculateMean requires an array of numbers");
    }
    total = total + item;
  }
  return total / list.length;
}

console.log(calculateMean([0.001, 0.002, 0.0015]));

module.exports = calculateMean;
