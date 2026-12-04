let timerId = null;

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function showTime(totalSeconds) {
  document.getElementById("timeRemaining").textContent =
    `Time Remaining: ${formatTime(totalSeconds)}`;
}

function stopCountdown() {
  clearInterval(timerId);
  timerId = null;
  document.body.style.backgroundColor = "";
}

function triggerAlarm() {
  stopCountdown();
  document.body.style.backgroundColor = "tomato";
  audio.loop = true; // plays continuously until Stop Alarm is clicked
  playAlarm();
}

function setAlarm() {
  const inputValue = document.getElementById("alarmSet").value;
  let remaining = Number(inputValue);

  // Ignore empty or invalid input. The maximum is 4 hours = 14400 seconds.
  if (inputValue === "" || !Number.isInteger(remaining) || remaining < 0 || remaining > 14400) {
    return;
  }

  stopCountdown();
  pauseAlarm();
  showTime(remaining);

  if (remaining === 0) {
    triggerAlarm();
    return;
  }

  timerId = setInterval(() => {
    remaining--;
    showTime(remaining);

    if (remaining <= 0) {
      triggerAlarm();
    }
  }, 1000);
}

// Stop Alarm also stops the countdown and puts the background back
window.addEventListener("load", () => {
  document.getElementById("stop").addEventListener("click", stopCountdown);
});

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
