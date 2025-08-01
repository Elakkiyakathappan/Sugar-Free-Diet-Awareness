let sugarFreeCount = 0;
const quoteDisplay = document.getElementById("dailyQuote");
const sugarCountDisplay = document.querySelector("#sugarDays span");

const quotes = [
  "Eat clean, feel supreme 💚",
  "You are what you eat. Eat real. 🍏",
  "Small steps every day 👣 lead to big changes.",
  "A healthy outside starts from the inside 🥑",
  "Food is fuel, not therapy 🔥",
  "Don’t count calories, make calories count 🌟"
];

// Smooth count animation
function animateCounter(element, start, end, duration) {
  let startTime = null;

  function animate(time) {
    if (!startTime) startTime = time;
    const progress = Math.min((time - startTime) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent = value;
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }

  requestAnimationFrame(animate);
}

// Triggered when button is clicked
function addSugarFreeDay() {
  const previous = sugarFreeCount;
  sugarFreeCount++;
  animateCounter(sugarCountDisplay, previous, sugarFreeCount, 600); // 600ms
}

// Show quote on load
function showRandomQuote() {
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteDisplay.textContent = quote;
}

document.addEventListener("DOMContentLoaded", showRandomQuote);
element.classList.add("animated");
setTimeout(() => {
  element.classList.remove("animated");
}, 300);
