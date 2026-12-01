function contains(object, propertyName) {
  if (
    object === null ||
    typeof object !== "object" ||
    Array.isArray(object)
  ) {
    throw new Error("contains requires an object");
  }

  return Object.prototype.hasOwnProperty.call(object, propertyName);
}

module.exports = contains;
