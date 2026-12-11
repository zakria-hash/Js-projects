let timeleft = 1500;
let sessioncnt = 0;
let isRunning = false;
let timerid = null;
let session = document.getElementById("count");
let display = document.getElementById("times");
let btnStart = document.getElementById("startBtn");
let btnPause = document.getElementById("pauseBtn");
let btnReset = document.getElementById("resetBtn");

function startTimer() {
  if (isRunning) return;
  isRunning = true;

  timerid = setInterval(() => {
    timeleft--;
    let minutes = Math.floor(timeleft / 60);
    let seconds = timeleft % 60;

    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    display.innerText = minutes + ":" + seconds;

    if (timeleft === 0) {
      clearInterval(timerid);
      isRunning = false;
      sessioncnt++;
      session.innerText = sessioncnt;

      if (sessioncnt === 4) {
        alert("4 sessions done! Take a 15 minute rest!");
      } else {
        alert("Session done! Take a 5 minute rest!");
      }
    }
  }, 1000);
}

btnStart.addEventListener("click", startTimer);
function pauseTimer() {
  clearInterval(timerid);
  isRunning = false;
}

btnPause.addEventListener("click", pauseTimer);
function resetTimer() {
  clearInterval(timerid);
  isRunning = false;
  timeleft = 1500;
  display.innerText = "25:00";
}

btnReset.addEventListener("click", resetTimer);
