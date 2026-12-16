let timer;
let remainingTime = 0;
let isPaused = false;

function setAlarm() {
  const alarmInput = document.querySelector("#alarmSet");
  const alarmTime = document.querySelector("#timeRemaining");

  let timeInSecond = Number(alarmInput.value);

  if (
    alarmInput.value.trim() === "" ||
    !Number.isFinite(timeInSecond) ||
    timeInSecond <= 0
  ) {
    return;
  }

  clearInterval(timer);
  audio.pause();
  audio.currentTime = 0;

  remainingTime = timeInSecond;
  isPaused = false;

  document.body.style.background = "#F8FAFC";

  startTimer();

  alarmTime.innerText = `Time Remaining: ${formatTime(remainingTime)}`;
}

function startTimer() {
  clearInterval(timer);

  timer = setInterval(() => {
    remainingTime--;

    if (remainingTime <= 0) {
      remainingTime = 0;
      clearInterval(timer);
      timer = null;

      playAlarm();
      document.body.style.background = "#FEE2E2";
    }

    document.querySelector("#timeRemaining").innerText =
      `Time Remaining: ${formatTime(remainingTime)}`;
  }, 1000);
}

function pauseTimer() {
  if (timer === null || timer === undefined || isPaused) {
    return;
  }

  clearInterval(timer);
  timer = null;

  isPaused = true;
  pauseAlarm();
}

function resumeTimer() {
  if (!isPaused || remainingTime <= 0) {
    return;
  }

  isPaused = false;
  startTimer();
}

function formatTime(timeInSecond) {
  let second = timeInSecond % 60;
  let minute = Math.floor(timeInSecond / 60);

  return `${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`;
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");
audio.loop = true;

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("pause").addEventListener("click", () => {
    if (isPaused) {
      resumeTimer();
    } else {
      pauseTimer();
    }
  });

  document.getElementById("stop").addEventListener("click", () => {
    stopAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

function stopAlarm() {
  clearInterval(timer);
  timer = null;

  remainingTime = 0;
  isPaused = false;

  audio.pause();
  audio.currentTime = 0;

  document.body.style.background = "#F8FAFC";

  document.querySelector("#timeRemaining").innerText = "Time Remaining: 00:00";
}

window.onload = setup;
