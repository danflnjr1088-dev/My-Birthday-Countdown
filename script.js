const birthday = new Date("2026-11-15T00:00:00");
const monthsSpan = document.querySelector(".months span");
const weeksSpan = document.querySelector(".weeks span");
const daysSpan = document.querySelector(".days span");
const hoursSpan = document.querySelector(".hours span");
const minutesSpan = document.querySelector(".minutes span");


function updateCountdown() {
const now = new Date();
const timeLeft = birthday - now;

 if (timeLeft <= 0) {
  document.getElementById("Countdown").style.display = "none";
  document.getElementById("birthday-message").classList.remove("hidden");
   confetti({
  particleCount: 150,
  spread: 100,
  origin: { y: 0.6 }
});
  return;
 } 

const totalSeconds = Math.floor(timeLeft / 1000);
const totalMonths = Math.floor(totalSeconds / 2592000);
const totalWeeks = Math.floor(totalSeconds / 604800);
const totalDays = Math.floor(totalSeconds / 86400);
const totalHours = Math.floor(totalSeconds / 3600);
const totalMinutes = Math.floor(totalSeconds / 60);


monthsSpan.textContent = totalMonths + "-Months";
weeksSpan.textContent = totalWeeks + "-Weeks";
daysSpan.textContent = totalDays + "-Days";
hoursSpan.textContent = totalHours + "-Hours";
minutesSpan.textContent = totalMinutes + "-Minutes";
  }
setInterval(updateCountdown, 1000);