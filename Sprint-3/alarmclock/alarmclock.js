let remainingSeconds = 0;
let countdownId = null;

function setAlarm() {
  const seconds = Number(document.getElementById("alarmSet").value);

  if (!Number.isSafeInteger(seconds) || seconds <= 0) {
    return;
  }

  if (countdownId !== null) {
    window.clearInterval(countdownId);
  }

  remainingSeconds = seconds;
  updateTimeRemaining();

  countdownId = window.setInterval(() => {
    remainingSeconds -= 1;
    updateTimeRemaining();

    if (remainingSeconds === 0) {
      window.clearInterval(countdownId);
      countdownId = null;
      playAlarm();
    }
  }, 1000);
}

function updateTimeRemaining() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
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
}

function playAlarm() {
  audio.loop = true;
  audio.play();
}

function pauseAlarm() {
  audio.pause();
  audio.currentTime = 0;
}

window.onload = setup;
