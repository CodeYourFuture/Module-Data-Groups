// In the prep, we implemented a function to parse query strings.
// Unfortunately, it contains several bugs!
// Below are some test cases the implementation doesn't handle well.
// Fix the implementation for these tests, and try to think of as many other edge cases as possible - write tests and fix those too.

const parseQueryString = require("./querystring.js");

test("should parse values containing '='", () => {
  expect(parseQueryString("equation=a=b-2")).toEqual({
    equation: "a=b-2",
  });
});

test("should ignore empty key-value pairs", () => {
  expect(parseQueryString("key1=value1&&key2=value2&")).toEqual({
    key1: "value1",
    key2: "value2",
  });
});

test("should accept empty string as key or as value", () => {
  expect(parseQueryString("=value")).toEqual({ "": "value" });
  expect(parseQueryString("key")).toEqual({ key: "" });
  expect(parseQueryString("key=")).toEqual({ key: "" });
  expect(parseQueryString("=")).toEqual({ "": "" });
});

test("should decode percent-encoded characters", () => {
  expect(parseQueryString("%24half=1%2F2")).toEqual({
    $half: "1/2",
  });
});

test("should replace '+' by ' '", () => {
  expect(parseQueryString("full+name=John+Doe")).toEqual({
    "full name": "John Doe",
  });
});

// Stretch exercise: Handling query strings that contain identical keys

// Delete this test if you are not working on this optional case
test("should store values of a key in an array when the key has 2 or more values", () => {
  expect(parseQueryString("key=value1&key=value2&key=value3&foo=bar")).toEqual({
    key: ["value1", "value2", "value3"],
    foo: "bar",
  });
});

test("should return an empty object for empty or missing input", () => {
  expect(parseQueryString("")).toEqual({});
  expect(parseQueryString()).toEqual({});
});

test("should decode encoded separators and Unicode characters", () => {
  expect(parseQueryString("search=a%26b%3Dc&name=Jos%C3%A9")).toEqual({
    search: "a&b=c",
    name: "José",
  });
});

test("should safely parse a __proto__ key", () => {
  const result = parseQueryString("__proto__=safe");

  expect(Object.prototype.hasOwnProperty.call(result, "__proto__")).toBe(true);
  expect(result.__proto__).toBe("safe");
  expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
});

test("should not add query parameters to Object.prototype", () => {
  const key = "__queryStringTestProperty__";
  const originalDescriptor = Object.getOwnPropertyDescriptor(Object.prototype, key);

  try {
    const result = parseQueryString(`${key}=safe`);

    expect(result[key]).toBe("safe");
    expect(Object.hasOwn(Object.prototype, key)).toBe(false);
  } finally {
    if (originalDescriptor) {
      Object.defineProperty(Object.prototype, key, originalDescriptor);
    } else {
      delete Object.prototype[key];
    }
  }
});
