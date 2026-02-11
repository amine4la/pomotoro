// Retrieve our studyData
let studyData = JSON.parse(sessionStorage.getItem("studyData"));

/* The structure of studyData is as follows:
   totalSeconds: totalSeconds,          // total goal across all cycles
   singleStudyLength: singleStudyLength, // each individual study duration in minutes
   breakLength: breakLength              // each individual break duration in minutes
*/

// Convert and store our base values in seconds for easy math
let totalStudyGoal = studyData.totalSeconds; // total overall study time (seconds)
let totalSecondsRemaining = studyData.singleStudyLength * 60; // countdown for current study phase
let breakSecondsRemaining = studyData.breakLength * 60; // countdown for break phase

// default state setup
let timerRunning = false; // main flag for whether timer is active
let timerInterval; // interval tracking
let onBreak = false; // flag for when we are in a break
let isPaused = false; // if user manually paused
let isStudyPhase = true; // determines if we're in a study block or break
let endTime; // expected end timestamp for current countdown

let timeStarted; // when did we start studying
let counterBreak = 0; // simple counter for breaks
let counterStudy = 0; // simple study counter

// create audio object
const bellSound = new Audio("music/bell.mp3");

// Display the default durations on screen before user starts
document.querySelector("#studyTime").textContent =
  studyData.singleStudyLength + " min study";
document.querySelector("#breakTime").textContent =
  studyData.breakLength + " min break";

// main button setup
const startBtn = document.getElementById("start");
startBtn.addEventListener("click", handleToggle);

// display overall time
document.getElementById(
  "overallTime"
).innerHTML = `<span class="blueHue">${Math.floor(
  totalStudyGoal / 3600
)}</span>hr 
   <span class="blueHue">${Math.floor(
     (totalStudyGoal % 3600) / 60
   )}</span>m left`;

// handle button toggle for start / pause / resume
function handleToggle() {
  if (!timerRunning) {
    // timer currently stopped -> start a new countdown
    startTime();
    startBtn.textContent = "Pause";
  } else if (isPaused) {
    // resume if previously paused
    resumeTimer();
    startBtn.textContent = "Pause";
  } else {
    // currently running to pause
    pauseTimer();
    startBtn.textContent = "Resume";
  }
}

// time start function
function startTime() {
  if (timeStarted === undefined) {
    timeStarted = Date.now();
  }
  timerRunning = true;
  isPaused = false;
  // add css class to overall timer
  document.getElementById("timeMain").classList.add("timerActiveBg");

  if (isStudyPhase) {
    document.querySelector(".focus").classList.add("activePhase");
    document.querySelector(".break").classList.remove("activePhase");
  } else {
    document.querySelector(".break").classList.add("activePhase");
    document.querySelector(".focus").classList.remove("activePhase");
  }

  // once we start, change CSS of overall timer
  document.getElementById("timeMain").classList.add("activeTimer");
  document.getElementById("timeMain").classList.remove("overallTimer");

  // determine active duration based on current phase
  const duration = Math.min(
    isStudyPhase ? totalSecondsRemaining : breakSecondsRemaining,
    totalStudyGoal
  );

  // expected end time for current countdown
  endTime = Date.now() + duration * 1000;

  clearInterval(timerInterval); // reset any old intervals
  timerInterval = setInterval(() => {
    // skip updates if paused
    if (isPaused) return;

    // calculate how many seconds remain based on the current system time
    const timeLeft = Math.max(0, Math.floor((endTime - Date.now()) / 1000));

    // update the correct phase’s remaining seconds
    if (isStudyPhase) totalSecondsRemaining = timeLeft;
    else breakSecondsRemaining = timeLeft;

    // update visuals every tick
    updateDisplay();

    // when countdown hits zero, switch phase
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerRunning = false;

      // play transition sound
      bellSound.currentTime = 0;
      bellSound.play();

      if (isStudyPhase) {
        // Finished a study block  move to break phase
        counterStudy++;
        console.log("Study done Break starting");

        onBreak = true;
        isStudyPhase = false;
        breakSecondsRemaining = studyData.breakLength * 60;
        startBtn.textContent = "Pause";
        startTime(); // auto-start the break
      } else {
        // Finished a break. move back to study phase
        counterBreak++;
        console.log("Break done. Study starting");

        onBreak = false;
        isStudyPhase = true;
        totalSecondsRemaining = studyData.singleStudyLength * 60;
        startBtn.textContent = "Pause";
        startTime(); // auto-start next study block
      }

      // reduce the total remaining study goal after each full study+break cycle
      totalStudyGoal -= duration;

      // when goal reaches zero, session complete
      if (totalStudyGoal <= 0) {
        console.log("All study cycles complete!");
        clearInterval(timerInterval);
        // prepare info for summary page
        let summaryData = {
          totalStudyTime: studyData.totalSeconds,
          singleStudyLength: studyData.singleStudyLength,
          breakLength: studyData.breakLength,
          timeStarted: timeStarted,
          timeEnded: Date.now(),
          counterBreak: counterBreak,
          counterStudy: counterStudy,
        };
        sessionStorage.setItem("summaryData", JSON.stringify(summaryData));
        window.location.href = "summary.html";
      }
    }
  }, 1000);
}

// PAUSE TIMER FUNCTION
function pauseTimer() {
  isPaused = true;
  timerRunning = true; // remains true so toggle button stays consistent
  clearInterval(timerInterval);
  timerInterval = null;
}

// RESUME TIMER FUNCTION
function resumeTimer() {
  isPaused = false;
  startTime();
}

// DISPLAY UPDATE FUNCTION
function updateDisplay() {
  const currentSeconds = isStudyPhase
    ? totalSecondsRemaining
    : breakSecondsRemaining;
  const hours = Math.floor(currentSeconds / 3600);
  const minutes = Math.floor((currentSeconds % 3600) / 60);
  const seconds = currentSeconds % 60;

  // dynamically display the countdown based on current phase
  if (isStudyPhase) {
    // Show live countdown for study phase
    document.querySelector("#studyTime").textContent = `${hours
      .toString()
      .padStart(2, "0")} : ${minutes.toString().padStart(2, "0")} : ${seconds
      .toString()
      .padStart(2, "0")}`;
    document.querySelector(
      "#breakTime"
    ).textContent = `${studyData.breakLength} min next break`;
  } else {
    // Show live countdown for break phase
    document.querySelector("#breakTime").textContent = `${hours
      .toString()
      .padStart(2, "0")} : ${minutes.toString().padStart(2, "0")} : ${seconds
      .toString()
      .padStart(2, "0")}`;
    document.querySelector(
      "#studyTime"
    ).textContent = `${studyData.singleStudyLength} min next focus`;
  }

  // we also want to update the overall timer display
  document.getElementById(
    "overallTime"
  ).innerHTML = `<span class="blueHue">${Math.floor(
    totalStudyGoal / 3600
  )}</span>hr 
   <span class="blueHue">${Math.floor(
     (totalStudyGoal % 3600) / 60
   )}</span>m left`;
}
