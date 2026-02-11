// Data Retrieval

/* Our goal is to store the following information from the user 

1) Total hours of study 
2) Total minutes of study
3) The amount of studying before each break. 

*/
let hours = 0;
let minutes = 0;
let singleStudyLength = 0;
let userSubmit = false;
let breakLength = 0;

document.getElementById("start-btn").addEventListener("click", function () {
  userSubmit = true;
  hours = parseInt(document.getElementById("quantity").value);
  minutes = parseInt(document.getElementById("minutes").value);
  singleStudyLength = parseInt(
    document.getElementById("singleStudyLength").value
  );
  breakLength = parseInt(document.getElementById("breakLength").value);

  // data validation

  if (hours < 0 || isNaN(hours)) {
    // set hours to 0 if invalid input
    hours = 0;
  }

  if (minutes < 0 || minutes > 60 || isNaN(minutes)) {
    // set minutes to 5 if invalid input
    minutes = 5;
    if (minutes === 60) {
      minutes = 0;
      hours += 1;
    }
  }
  if (singleStudyLength <= 0 || isNaN(singleStudyLength)) {
    // set session length to 25 if invalid input
    breakDuration = 25;
  }
  // debugging purposes

  if (userSubmit) {
    console.log("Hours: " + hours);
    console.log("Minutes: " + minutes);
    console.log("break Length: " + singleStudyLength);
  }

  // Convert our hours and minutes into seconds for precise and easy handling of time
  let totalSeconds = hours * 3600 + minutes * 60;

  let studyData = {
    totalSeconds: totalSeconds,
    singleStudyLength: singleStudyLength,
    breakLength: breakLength,
  };
  // Store the data in session storage for access in other HTML files.
  sessionStorage.setItem("studyData", JSON.stringify(studyData));
  window.location.href = "timer.html";
});
