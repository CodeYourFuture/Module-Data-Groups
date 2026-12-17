const path = require("path");
const { JSDOM } = require("jsdom");

let page;
let alarmAudio;

beforeEach(async () => {
  alarmAudio = {
    currentTime: 0,
    loop: false,
    pause: jest.fn(),
    play: jest.fn(),
  };

  page = await JSDOM.fromFile(path.join(__dirname, "index.html"), {
    resources: "usable",
    runScripts: "dangerously",
    beforeParse(window) {
      window.Audio = jest.fn(() => alarmAudio);
      Object.defineProperty(window.HTMLElement.prototype, "innerText", {
        get() {
          return this.textContent;
        },
        set(value) {
          this.textContent = value;
        },
      });
    },
  });

  await new Promise((resolve) => {
    page.window.addEventListener("load", resolve, { once: true });
  });

  page.window.setInterval = jest.fn(
    (callback) => page.window.setInterval.mock.calls.length
  );
  page.window.clearInterval = jest.fn();
});

afterEach(() => {
  page.window.close();
});

test("pauses the countdown and resumes it from the remaining time", () => {
  const input = page.window.document.querySelector("#alarmSet");
  const setButton = page.window.document.querySelector("#set");
  const pauseButton = page.window.document.querySelector("#pauseResume");
  const heading = page.window.document.querySelector("#timeRemaining");

  input.value = "2";
  setButton.click();
  pauseButton.click();

  expect(page.window.clearInterval).toHaveBeenCalledWith(1);
  expect(pauseButton).toHaveTextContent("Resume");
  expect(heading).toHaveTextContent("Time Remaining: 00:02");

  pauseButton.click();
  page.window.setInterval.mock.calls[1][0]();

  expect(pauseButton).toHaveTextContent("Pause");
  expect(heading).toHaveTextContent("Time Remaining: 00:01");
});

test("flashes the page and plays the alarm when the countdown ends", () => {
  const input = page.window.document.querySelector("#alarmSet");
  const setButton = page.window.document.querySelector("#set");
  const stopButton = page.window.document.querySelector("#stop");

  input.value = "1";
  setButton.click();
  page.window.setInterval.mock.calls[0][0]();

  expect(page.window.document.body).toHaveClass("alarm-finished");
  expect(alarmAudio.play).toHaveBeenCalledTimes(1);

  stopButton.click();

  expect(page.window.document.body).not.toHaveClass("alarm-finished");
});

test("resets the audio when starting a new countdown", () => {
  const input = page.window.document.querySelector("#alarmSet");
  const setButton = page.window.document.querySelector("#set");

  input.value = "1";
  setButton.click();
  page.window.setInterval.mock.calls[0][0]();

  alarmAudio.currentTime = 12;
  alarmAudio.pause.mockClear();
  input.value = "10";
  setButton.click();

  expect(alarmAudio.pause).toHaveBeenCalledTimes(1);
  expect(alarmAudio.currentTime).toBe(0);
  expect(page.window.document.body).not.toHaveClass("alarm-finished");
});

test("renders the time passed to updateTimeRemaining", () => {
  page.window.updateTimeRemaining(61);

  expect(page.window.document.querySelector("#timeRemaining")).toHaveTextContent(
    "Time Remaining: 01:01"
  );
});
