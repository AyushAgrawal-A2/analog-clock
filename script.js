const secondElement = document.querySelector(".second");
const minuteElement = document.querySelector(".minute");
const hourElement = document.querySelector(".hour");
const timeDisplay = document.querySelector(".time-display");
const dateDisplay = document.querySelector(".date-display");
const themeToggle = document.querySelector(".theme-toggle");

// Initialize
update();
setInterval(update, 1000);

// Theme toggle
const savedTheme = localStorage.getItem("theme") || "dark";
if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

function update() {
  const date = new Date();
  const sec = date.getSeconds();
  const minute = date.getMinutes() + sec / 60;
  const hour = date.getHours() + minute / 60;
  
  const secAngle = sec * 6;
  const minuteAngle = minute * 6;
  const hourAngle = hour * 30;
  
  setAngle(secondElement, secAngle);
  setAngle(minuteElement, minuteAngle);
  setAngle(hourElement, hourAngle);
  
  // Update digital display
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const ampm = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  
  timeDisplay.textContent = `${pad(displayHours)}:${pad(minutes)}:${pad(seconds)} ${ampm}`;
  
  // Update date display
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  dateDisplay.textContent = date.toLocaleDateString('en-US', options);
}

function setAngle(element, angle) {
  element.style.setProperty("--angle", `${angle}deg`);
}

function pad(num) {
  return num.toString().padStart(2, "0");
}
