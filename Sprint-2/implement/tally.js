function tally(items) {
  if (!Array.isArray(items)) {
    throw new Error("tally requires an array");
  }

  const counts = {};

  for (const item of items) {
    if (Object.prototype.hasOwnProperty.call(counts, item)) {
      counts[item] += 1;
    } else {
      Object.defineProperty(counts, item, {
        value: 1,
        enumerable: true,
        configurable: true,
        writable: true,
      });
    }
  }

  return counts;
}

module.exports = tally;
