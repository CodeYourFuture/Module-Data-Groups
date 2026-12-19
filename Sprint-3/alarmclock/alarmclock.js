let countdown;

function setAlarm() {
  const input = document.getElementById("alarmSet");
  const seconds = Number(input.value);
  const heading = document.getElementById("timeRemaining");

  clearInterval(countdown);
  let remainingTime = seconds;

  countdown = setInterval(() => {
    remainingTime--;
  

  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;

  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  heading.textContent = `Time Remaining: ${formattedMinutes}:${formattedSeconds}`;

  if (remainingTime === 0) {
  clearInterval(countdown);
  playAlarm();
}

}, 1000);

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
