// Imports the testing utilities from Vitest
import { describe, it, expect } from "vitest";

// Imports the functions to test from utils.js
import { toggleNavbar, createTask, getYouTubeVideoId } from "./utils.js"; // relative path


// Navbar toggle tests
describe("toggleNavbar function", () => {
  it("should toggle navbar text and state correctly", () => {

    // Calls the function assuming navbar is open (true)
    let result = toggleNavbar(true);
    expect(result.text).toBe("X"); // Checks that the returned button text is 'X'
    expect(result.next).toBe(false); // Clicking again should close the navbar (false)

    // Calls the function assuming navbar is closed (false)
    result = toggleNavbar(false);
    expect(result.text).toBe("☰"); // Checks that the returned button text is '☰'
    expect(result.next).toBe(true); // Clicking again should open the navbar (true)
  });
});


// Create task on to do list
describe("createTask function", () => {
  it("should create a task object with text and completed=false", () => {
    
    // Calls createTask with valid text
    const task = createTask("My Task");

    // Ensures the function returns an object
    expect(task).toEqual({ text: "My Task", completed: false });
  });

  // These check if the input is valid
  it("should return null for empty or whitespace-only strings", () => {

    // An empty string should not create a task
    expect(createTask("")).toBeNull();

    // Whitesspace should not create a task
    expect(createTask("   ")).toBeNull();
  });
});

describe("getYouTubeVideoId function", () => {
  it("should extract the video ID from a valid YouTube URL", () => {
    const url = "https://www.youtube.com/watch?v=abcd1234XYZ";
    expect(getYouTubeVideoId(url)).toBe("abcd1234XYZ");
  });

  it("should return null for an invalid URL", () => {
    const url = "https://example.com/video";
    expect(getYouTubeVideoId(url)).toBeNull();
  });
});
