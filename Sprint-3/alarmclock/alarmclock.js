let timer;
function setAlarm() {
  if (timer) {
    clearInterval(timer);
  }
  const alarmTime = Number(document.getElementById("alarmSet").value);
  let alarmTimeRemaining = Math.max(0, alarmTime);
  if (alarmTimeRemaining <= 0 || !Number.isInteger(alarmTime)) {
    alert("Please insure countdown time is at least 1 second");
    return false;
  }
  const min = Math.floor(alarmTimeRemaining / 60);
  const sec = alarmTimeRemaining % 60;

  document.getElementById("timeRemaining").textContent =
    `Time Remaining: ${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;

  timer = setInterval(() => {
    alarmTimeRemaining = alarmTimeRemaining - 1;
    if (alarmTimeRemaining === 0) {
      clearInterval(timer);
      playAlarm();
    }
    const min = Math.floor(alarmTimeRemaining / 60);
    const sec = alarmTimeRemaining % 60;

    document.getElementById("timeRemaining").textContent =
      `Time Remaining: ${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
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
}

window.onload = setup;
