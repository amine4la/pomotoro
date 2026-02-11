document.addEventListener("DOMContentLoaded", () => {
  // reset button
  document.getElementById("restartBtn").addEventListener("click", () => {
    console.log("Restart button clicked");
    // clear session storage and go back to main page
    sessionStorage.clear();
    window.location.href = "main.html";
  });

  // retrieve info from session storage on study data
  const summaryData = JSON.parse(sessionStorage.getItem("summaryData"));

  //this is the format of the data
  /**l
     *  summaryData = {
          totalStudyTime: studyData.totalSeconds,
          singleStudyLength: studyData.singleStudyLength,
          breakLength: studyData.breakLength,
          timeStarted: timeStarted,
          timeEnded: Date.now(),
          counterBreak: counterBreak,
          counterStudy: counterStudy

        }*/
  // mock data for testing purposes only
  /*
       summaryData = {
        totalStudyTime: 3600,
        singleStudyLength: 25,
        breakLength: 5,
        timeStarted: Date.now() - 3600000, // 1 hour ago
        timeEnded: Date.now(),
        counterBreak: 5,
        counterStudy: 5,
       }*/
  // display total study time
  const totalHours = Math.floor(summaryData.totalStudyTime / 3600);
  const totalMinutes = Math.floor((summaryData.totalStudyTime % 3600) / 60);
  //updating all the data
  document.getElementById(
    "timeStudied"
  ).textContent = `${totalHours} hours and ${totalMinutes} minutes of active studying.`;
  document.getElementById(
    "startTime"
  ).textContent = `Session started at ${new Date(
    summaryData.timeStarted
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })} and ended at ${new Date(summaryData.timeEnded).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
  document.getElementById(
    "breakCount"
  ).textContent = `You've taken ${summaryData.counterBreak} breaks, each a total of ${summaryData.breakLength} minutes`;

  // retrieve tasks from localStorage
  let tasks = JSON.parse(sessionStorage.getItem("tasks"));
  console.log(tasks + " from summary.js");
  if (tasks.length > 0) {
    // if we have more than one task, we will remove the default place holder message and insert our own
    document.getElementById("noTask").remove();
    let taskListDiv = document.querySelector(".completedTasks");
    let ul = document.createElement("ul");
    tasks.forEach((task) => {
      let li = document.createElement("li");
      li.textContent = task;
      ul.appendChild(li);
    });
    taskListDiv.appendChild(ul);
  }
});
