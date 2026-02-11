document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggle-btn");
  const navbar = document.getElementById("navbar");
  let isOpen = true;

  toggleBtn.addEventListener("click", () => {
    navbar.classList.toggle("hidden");
    toggleBtn.textContent = isOpen ? "☰" : "X";
    isOpen = !isOpen;
  });
});
// Session storage for the tasks. We will store each task in an array.
let tasks = [];
sessionStorage.setItem("tasks", JSON.stringify(tasks));

/* Hides the Navigation Bar.
  Shows the pages and Modals settings:
    - Home
    - Background
    - Volume
*/

const toggleBtn = document.getElementById("toggle-btn");
const navbar = document.querySelector(".navbar");

// Hides Navbar
toggleBtn.addEventListener("click", () => {
  navbar.classList.toggle("hidden");
});

const backgroundBtn = document.getElementById("background-btn");
const backgroundModal = document.getElementById("background");
const closeBackground = document.getElementById("close-background");

// Open's modal when "Background" is clicked
backgroundBtn.addEventListener("click", (e) => {
  e.preventDefault();
  backgroundModal.style.display = "flex";
});

// Close modal when "x" is clicked
closeBackground.addEventListener("click", () => {
  backgroundModal.style.display = "none";
});

// Close modal when clicking outside the popup
window.addEventListener("click", (e) => {
  if (e.target === backgroundModal) {
    backgroundModal.style.display = "none";
  }
});

const audioBtn = document.getElementById("audio-btn");
const audioModal = document.getElementById("audio");
const closeAudio = document.getElementById("close-audio");

// Open's modal when "Audio" is clicked
audioBtn.addEventListener("click", (e) => {
  e.preventDefault();
  audioModal.style.display = "flex";
});

// Close modal when "x" is clicked
closeAudio.addEventListener("click", () => {
  audioModal.style.display = "none";
});

// Close modal when clicking outside the popup
window.addEventListener("click", (e) => {
  if (e.target === audioModal) {
    audioModal.style.display = "none";
  }
});

/* Manages the To-Do List.
  Allows users to:
    - Add new tasks
    - Delete tasks
    - Mark tasks as completed
    - Add tasks by pressing "Enter" or "Add" button
*/

const addBtn = document.getElementById("add-btn");
const newTaskInput = document.getElementById("new-task");
const todoList = document.getElementById("todo-list");

// Add Tasks
function addTask() {
  const taskText = newTaskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <input type="checkbox">
    ${taskText}
    <button class="delete-btn">✖</button>
    `;

  todoList.appendChild(li);
  newTaskInput.value = "";
}

// Add button click
addBtn.addEventListener("click", addTask);

// Enter to add task
newTaskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Handle check/uncheck
todoList.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const listItem = e.target.parentElement;

    // code to remove from sessionStorage
    tasks.splice(
      tasks.indexOf(listItem.textContent.replace("✖", "").trim()),
      1
    );
    sessionStorage.setItem("tasks", JSON.stringify(tasks));
    e.target.parentElement.remove();
    listItem.classList.toggle("completed", e.target.checked);
  }

  if (e.target.type === "checkbox") {
    const listItem = e.target.parentElement;
    listItem.classList.toggle("completed", e.target.checked);
    let text = listItem.textContent.replace("✖", "").trim();
    if (e.target.checked) {
      // Mark complete
      tasks.push(text);
    } else {
      // Remove from our tasks
      const idx = tasks.indexOf(text);
      if (idx !== -1) tasks.splice(idx, 1);
    }
    // as it is now completed, we will add article to sessionStorage
    sessionStorage.setItem("tasks", JSON.stringify(tasks));
  }
});

/* More In Depth Background 
    - Saves and closes when done is clicked
    - Background changes when images are clicked
*/
// if we do not have a background in user's browser, we will set it to a default to avoid a bland look.
if (!localStorage.getItem("selectedBg")) {
  console.log("No background found, setting default.");
  localStorage.setItem("selectedBg", 'url("background/bg12.jpg")');
}

document.addEventListener("DOMContentLoaded", () => {
  const bgBoxes = document.querySelectorAll(".bg");
  const doneButton = document.querySelector(".done");
  const bgModal = document.querySelector(".background");

  // When page loads, check if user saved a background before
  const savedBg = localStorage.getItem("selectedBg");
  console.log(savedBg);
  if (savedBg) {
    document.body.style.backgroundImage = savedBg;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
  }

  // When a background is clicked, apply it but keep modal open
  bgBoxes.forEach((box) => {
    box.addEventListener("click", () => {
      const bgImage = getComputedStyle(box).backgroundImage;

      // Apply the new background
      document.body.style.backgroundImage = bgImage;
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      document.body.style.backgroundRepeat = "no-repeat";

      localStorage.setItem("selectedBg", bgImage); // keep the background saved persistent across user browsers for future visits
    });
  });

  // Close modal when "Done" button is clicked
  if (doneButton) {
    doneButton.addEventListener("click", () => {
      bgModal.style.display = "none";
    });
  }
});

/* More In Depth Background
    - Saves and closes when done is clicked
    - Audio slides
      - One : Music Volume
      - Two : Ambience Volume
    - Import from youtube
    - Continues playing even if modal closes
*/

// Toggle dropdown visibility
function toggleDropdown(id) {
  const dropdown = document.getElementById(id);
  dropdown.style.display =
    dropdown.style.display === "block" ? "none" : "block";
}

// Play audio independently
function playAudio(path, playerId, name = "", btnId = "") {
  const player = document.getElementById(playerId);
  const btn = btnId ? document.getElementById(btnId) : null;

  player.src = path;
  player.style.display = "inline-block";
  player.play();

  if (btn) btn.textContent = name;

  // Hide dropdown
  if (btnId.includes("amb"))
    document.getElementById("ambDropdown").style.display = "none";
  if (btnId.includes("mus"))
    document.getElementById("musDropdown").style.display = "none";
}

function playYouTube() {
  const input = document.getElementById("youtube-link").value;
  const iframe = document.getElementById("youtubePlayer");

  // Extract the video ID from YouTube URL
  const videoIdMatch = input.match(/(?:v=|\/)([0-9A-Za-z_-]{11})/);
  if (videoIdMatch && videoIdMatch[1]) {
    const videoId = videoIdMatch[1];
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  } else {
    alert("Please enter a valid YouTube URL.");
  }
}

// Closes the Modal
function closeModal() {
  const modal = document.querySelector(".audio");
  modal.style.display = "none";
}
