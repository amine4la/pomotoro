// Get elements
const hourDisplay = document.getElementById("quantity");
const minuteDisplay = document.getElementById("minutes");
const hourPlus = document.getElementById("hourPlus");
const hourMinus = document.getElementById("hourMinus");
const minPlus = document.getElementById("minPlus");
const minMinus = document.getElementById("minMinus");

const breakSlider = document.getElementById("breakLength");
const breakLabel = document.getElementById("breakLabel");

const studyLabel = document.getElementById("studyLabel");
const studySlider = document.getElementById("singleStudyLength");

// Simple helpers to change vlaue on form when clicking on the buttons
// add hour
hourPlus.addEventListener("click", () => {
  hourDisplay.value = parseInt(hourDisplay.value || 0) + 1;
});

// reduce hour
hourMinus.addEventListener("click", () => {
  const current = parseInt(hourDisplay.value || 0);
  if (current > 0) hourDisplay.value = current - 1;
});

// add min
minPlus.addEventListener("click", () => {
  const current = parseInt(minuteDisplay.value || 0);
  if (current < 55) minuteDisplay.value = current + 5;
});

// reduce min
minMinus.addEventListener("click", () => {
  const current = parseInt(minuteDisplay.value || 0);
  if (current > 0) minuteDisplay.value = current - 5;
});

// Update value dynamically while sliding
breakSlider.addEventListener("input", () => {
  breakLabel.textContent = breakSlider.value;
});

// Update value dynamically while sliding
studySlider.addEventListener("input", () => {
  studyLabel.textContent = studySlider.value;
});
