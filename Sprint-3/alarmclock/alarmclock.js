let timer;

function setAlarm() {
  const alarmInput = document.getElementById("alarmSet").value;
  const heading = document.getElementById("timeRemaining");

  let timeRemaining = Number(alarmInput);

  if (alarmInput === "" || timeRemaining <= 0) {
    return;
  }

  clearInterval(timer);

  heading.textContent = `Time Remaining: 00:${String(timeRemaining).padStart(2, "0")}`;

  timer = setInterval(() => {
    timeRemaining = timeRemaining - 1;

    heading.textContent = `Time Remaining: 00:${String(timeRemaining).padStart(2, "0")}`;

    if (timeRemaining === 0) {
      clearInterval(timer);
      playAlarm();
    }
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
