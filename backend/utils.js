// Returns different navbar button states based on whether the navbar is Open or Closed
function toggleNavbar(isOpen) {
  return isOpen ? { text: 'X', next: false } : { text: '☰', next: true };
}


// Creates a new to-do task object
function createTask(taskText) {
  if (!taskText.trim()) return null;
  return { text: taskText, completed: false };
}

// Extracts a valid Youtube video ID from a URL
function getYouTubeVideoId(url) {
  const match = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})/);
  return match ? match[1] : null;
}

// Export for tests
export { toggleNavbar, createTask, getYouTubeVideoId };
