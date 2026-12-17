const path = require("path");
const { JSDOM } = require("jsdom");

let page;
let alarmAudio;

beforeEach(async () => {
  alarmAudio = {
    currentTime: 5,
    pause: jest.fn(),
    play: jest.fn(),
  };

  page = await JSDOM.fromFile(path.join(__dirname, "index.html"), {
    resources: "usable",
    runScripts: "dangerously",
    beforeParse(window) {
      window.Audio = jest.fn(() => alarmAudio);
    },
  });

  await new Promise((resolve) => {
    page.window.addEventListener("load", resolve, { once: true });
  });
});

afterEach(() => {
  page.window.close();
});

test("stops and rewinds the alarm when the stop button is clicked", () => {
  page.window.document.querySelector("#stop").click();

  expect(alarmAudio.pause).toHaveBeenCalledTimes(1);
  expect(alarmAudio.currentTime).toBe(0);
});

test("plays the alarm on a loop until it is stopped", () => {
  page.window.playAlarm();

  expect(alarmAudio.loop).toBe(true);
  expect(alarmAudio.play).toHaveBeenCalledTimes(1);
});
