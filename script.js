const time = document.querySelector(".time");



// update Clock function
function updateClock() {
  let now = new Date();
  let hours = formatTime(now.getHours());
  let minutes = formatTime(now.getMinutes());
  let seconds = formatTime(now.getSeconds());

  time.textContent = `${hours}:${minutes}:${seconds}`;
}

// format function
function formatTime(number) {
  return number < 10 ? "0" + number : number;
}

// show immediately 
updateClock();
// update every second
setInterval(updateClock, 1000);
