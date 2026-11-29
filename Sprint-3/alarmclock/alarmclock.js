let timer;
function setAlarm() {
  const inputValue = document.getElementById("alarmSet").value;
  const heading = document.getElementById("timeRemaining");

  let totalSeconds = Number(inputValue);

  if (inputValue === "" || totalSeconds <= 0) {
    return;
  }

  clearInterval(timer);

  function updateDisplay() {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    heading.textContent = `Time Remaining: ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  updateDisplay();

  timer = setInterval(() => {
    totalSeconds--;

    updateDisplay();

    if (totalSeconds === 0) {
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
