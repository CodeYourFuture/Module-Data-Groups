let intervalId;
function setAlarm() {
  if (intervalId) {
    clearInterval(intervalId);
  }
  const alarmTime = Number(document.getElementById("alarmSet").value);
  let alarmTimeRemaining = Math.max(0, alarmTime);
  if (alarmTimeRemaining <= 0 || !Number.isInteger(alarmTime)) {
    alert("Please enter a positive whole number of at least 1 second");
    return false;
  }
  audio.pause();
  function updateDisplay() {
    const min = Math.floor(alarmTimeRemaining / 60);
    const sec = alarmTimeRemaining % 60;

    document.getElementById("timeRemaining").textContent =
      `Time Remaining: ${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }
  updateDisplay();

  intervalId = setInterval(() => {
    alarmTimeRemaining = alarmTimeRemaining - 1;
    if (alarmTimeRemaining === 0) {
      clearInterval(intervalId);
      playAlarm();
    }
    updateDisplay();
  }, 1000);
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
  audio.play();
}

function pauseAlarm() {
  audio.pause();
  clearInterval(intervalId);
  document.getElementById("timeRemaining").textContent =
    "Time Remaining: 00:00";
}

window.onload = setup;
