# Day 5 – React Fundamentals and FocusFlow Application

**Date:** 28 December 2026  
**Module:** React Fundamentals  
**Project:** FocusFlow – React Productivity Dashboard

## Tasks Assigned

- Install and set up React.
- Understand the React project structure.
- Learn JSX, components, props, state, and Hooks.
- Convert the existing FocusFlow landing page into a React application.
- Practise Python and DSA interview questions.
- Update the GitHub repository.

## Concepts Learned

### 1. React Project Setup
Created a React application using Vite and installed the project dependencies with npm.

### 2. JSX
JSX is a JavaScript syntax extension that allows HTML-like markup to be written inside JavaScript. A React component returns JSX to describe the UI.

### 3. Components
Components are reusable pieces of UI. The FocusFlow application was divided into:
- Navbar
- Hero
- Dashboard
- Features
- About
- Footer

### 4. Props
Props are read-only values passed from a parent component to a child component. They allow components to receive and display dynamic data.

### 5. State and Hooks
State represents data managed by a component that can change over time. The `useState` Hook was used to update the task count in the dashboard.

The `useEffect` Hook was studied for handling side effects after rendering and when dependencies change.

### 6. Virtual DOM
The Virtual DOM is a lightweight JavaScript representation of the UI. React uses reconciliation to compare UI updates and determine the necessary changes to the browser DOM.

### 7. Single Page Application (SPA)
An SPA loads a page initially and updates its content dynamically during navigation without requiring a full browser-page reload for each interaction.

## Practical Project – FocusFlow

Converted the FocusFlow landing page into a component-based React application using React, JSX, JavaScript, CSS, and Vite.

### Components
- **Navbar:** Displays the FocusFlow title and navigation items.
- **Hero:** Introduces the productivity application.
- **Dashboard:** Displays completed tasks, progress, and pending tasks.
- **Features:** Presents task management, progress tracking, and team collaboration.
- **About:** Describes the purpose of FocusFlow.
- **Footer:** Displays footer information.

### Interactive Dashboard
Used `useState` to manage the completed task count. The dashboard calculates pending tasks and progress from the completed count. The Complete Task button stops incrementing when all tasks are completed.

### Run the Application

```bash
npm install
npm run dev
```

The React project is maintained in a separate repository:

[FocusFlow-React](https://github.com/Harini160126/FocusFlow-React)

## Python and DSA Practice

- **Dictionary vs List:** A list stores ordered values accessed by index. A dictionary stores key-value pairs accessed by keys. Dictionary keys are unique; assigning a duplicate key replaces its previous value.
- **Missing Number:** Used the expected sum formula n × (n + 1) / 2 and subtracted the actual list sum.
- **Two Sum:** Practised finding two values whose sum equals a target and returning their indexes.

Python solutions are available in the `Python_problems` folder.

## Key Learning Outcomes

- Set up and run a React project with Vite.
- Build a UI using reusable components.
- Pass data using props.
- Manage changing UI data with state.
- Use the `useState` and `useEffect` Hooks.
- Understand the Virtual DOM and SPA concepts.
- Convert a static landing page into a component-based React application.
- Practise list, dictionary, Missing Number, and Two Sum concepts.

## Status

Day 5 learning and the FocusFlow React application were completed. The application was pushed to its own GitHub repository, and this folder records the training notes and Python practice.
