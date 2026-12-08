const path = require("path");
const { JSDOM } = require("jsdom");

test("sets the page title to Quote generator app", async () => {
  const page = await JSDOM.fromFile(path.join(__dirname, "index.html"));

  expect(page.window.document.title).toBe("Quote generator app");

  page.window.close();
});
