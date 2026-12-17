let remainingSeconds = 0;
let countdownId = null;
let countdownPaused = false;

function setAlarm() {
  const seconds = Number(document.getElementById("alarmSet").value);

  if (!Number.isSafeInteger(seconds) || seconds <= 0) {
    return;
  }

  if (document.body.classList.contains("alarm-finished")) {
    pauseAlarm();
  }

  if (countdownId !== null) {
    window.clearInterval(countdownId);
  }

  const pauseButton = document.getElementById("pauseResume");
  countdownPaused = false;
  pauseButton.disabled = false;
  pauseButton.innerText = "Pause";
  remainingSeconds = seconds;
  updateTimeRemaining(remainingSeconds);

  startCountdown();
}

function startCountdown() {
  countdownId = window.setInterval(countdownTick, 1000);
}

function countdownTick() {
  remainingSeconds -= 1;
  updateTimeRemaining(remainingSeconds);

  if (remainingSeconds === 0) {
    window.clearInterval(countdownId);
    countdownId = null;
    countdownPaused = false;
    document.getElementById("pauseResume").disabled = true;
    document.body.classList.add("alarm-finished");
    playAlarm();
  }
}

function toggleCountdownPause() {
  const pauseButton = document.getElementById("pauseResume");

  if (countdownId !== null) {
    window.clearInterval(countdownId);
    countdownId = null;
    countdownPaused = true;
    pauseButton.innerText = "Resume";
  } else if (countdownPaused) {
    countdownPaused = false;
    pauseButton.innerText = "Pause";
    startCountdown();
  }
}

function updateTimeRemaining(timeInSeconds) {
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = timeInSeconds % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;

  document.getElementById("timeRemaining").innerText =
    `Time Remaining: ${formattedTime}`;
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });

  document
    .getElementById("pauseResume")
    .addEventListener("click", toggleCountdownPause);
}

function playAlarm() {
  audio.loop = true;
  audio.play();
}

function pauseAlarm() {
  audio.pause();
  audio.currentTime = 0;
  document.body.classList.remove("alarm-finished");
}

window.onload = setup;
