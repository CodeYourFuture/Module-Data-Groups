const timeRemainingEl = document.getElementById("timeRemaining");
const setTimeInput = document.getElementById("alarmSet");
let interval;

function setAlarm() {
  pauseAlarm();
  clearInterval(interval);
  let remainingTime = setTimeInput.value;

  if (remainingTime < 0 || remainingTime - Math.floor(remainingTime) != 0) {
    timeRemainingEl.innerText = "Please input a positive whole number";
    throw new Error(
      "Please input a positive whole number"
    );
  }

  setTimeRemainingEl(remainingTime);

  interval = setInterval(() => {
    remainingTime--;
    setTimeRemainingEl(remainingTime);
    if(remainingTime === 0){
      clearInterval(interval);
      playAlarm();
    }
  }, 1000);
};

function setTimeRemainingEl(remainingTime){
  let remainingMin = Math.floor(remainingTime / 60)
    .toString()
    .padStart(2, "0");
  let remainingSec = (remainingTime % 60).toString().padStart(2, "0");
  timeRemainingEl.innerText = `Time Remaining: ${remainingMin}:${remainingSec}`;
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("./alarmsound.mp3");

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
