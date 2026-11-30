function setAlarm() {
  const alarmTime = Number(document.getElementById("alarmSet").value);
  let alarmTimeRemaining = alarmTime;

  const min = Math.floor(alarmTimeRemaining / 60);
  const sec = alarmTimeRemaining % 60;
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
