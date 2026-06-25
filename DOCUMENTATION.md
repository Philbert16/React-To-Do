# React-To-Do Project Documentation

## Project Overview

This is a simple React + Vite to-do application created in the `React-To-Do` workspace.

## What has been implemented so far

- Created a `TodoList` component in `src/components/TodoList.jsx`
- Added local component state with React `useState`:
  - `newTask` to hold the current input text
  - `tasks` array to hold the list of to-do items
- Implemented an input field with `value={newTask}` and `onChange={handleClick}`
- Implemented an `addTask` button that:
  - alerts the user if the input is empty
  - adds the trimmed task to the `tasks` array
- Renders the task list in a `<ul>` with each task as an `<li>`
- Shows "No tasks yet." when the list is empty

### Delete functionality (added June 25, 2026)

- Added `deleteTask(index)` function that removes a task by its index using `.filter()`
- Each task item has a **×** delete button that calls `deleteTask(index)` on click
- The button has a `title="Delete task"` tooltip for accessibility

### Professional styling (added June 25, 2026)

- Replaced the default blank `index.css` with a full professional stylesheet
- Gradient background: `linear-gradient(135deg, #667eea, #764ba2)`
- Card-style task list container with white background, rounded corners, and box shadow
- Smooth hover/active transitions on buttons and list items
- Delete button starts grey (`#ccc`) and turns red (`#e74c3c`) on hover with a scale animation
- Input has focus ring matching the theme color
- Responsive layout centered on the page
