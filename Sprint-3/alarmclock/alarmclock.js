let timer = null;
let timeLeft = 0;

function showTime() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
 
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  const text = formattedMinutes + ":" + formattedSeconds;
  document.getElementById("timeRemaining").textContent =
    "Time Remaining: " + text;
}

function setAlarm() {
  clearInterval(timer);

  const input = document.getElementById("alarmSet").value;
  if (input.trim() === "") {
    return;
  }
  timeLeft = Number(input);
  if (
    timeLeft <= 0 ||
    !Number.isFinite(timeLeft) ||
    !Number.isInteger(timeLeft)
  ) {
    alert("Please enter a positive whole number.");
    return;
  }
  showTime();

  timer = setInterval(() => {
    timeLeft = timeLeft - 1;
    showTime();

    if (timeLeft === 0) {
      clearInterval(timer);
      timer = null;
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
