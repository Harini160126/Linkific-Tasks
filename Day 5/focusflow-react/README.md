
# FocusFlow – React Productivity Dashboard

FocusFlow is a responsive productivity landing page built using **React and Vite**. The project helps users understand how React applications are structured through reusable components and interactive UI elements.

This project is part of my **Day 5 React learning task** during my Python Full Stack Developer internship at Linkific.

## Project Overview

FocusFlow is designed to help users organize their tasks, monitor productivity, and understand their progress through a simple and clean interface.

The existing FocusFlow landing page was converted into a React application using a component-based architecture.

## Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Node.js
- npm

## Features

- Responsive productivity landing page
- Navigation bar
- Hero section with a call-to-action button
- Productivity dashboard
- Task completion counter
- Progress percentage display
- Pending task counter
- Feature cards
- About section
- Footer section
- Interactive dashboard using React state

## Project Structure

```text
focusflow-react/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Features.jsx
│   │   ├── About.jsx
│   │   └── Footer.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── Greeting.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## React Concepts Practiced

### 1. JSX
JSX allows us to write HTML-like syntax inside JavaScript to describe the user interface.

### 2. Components
The application is divided into reusable components such as Navbar, Hero, Dashboard, Features, About, and Footer.

### 3. Props
Props allow data to be passed from a parent component to a child component.

### 4. State
State stores data that can change over time and update the user interface.

### 5. useState Hook
The `useState` Hook is used to manage the task completion count in the dashboard.

### 6. useEffect Hook
Learned how the `useEffect` Hook handles side effects and runs after rendering based on its dependency array.

### 7. Virtual DOM
Learned how React uses a lightweight representation of the UI to determine and apply necessary updates.

### 8. Single Page Application (SPA)
Learned how a React application can update its content without requiring a full page reload for every UI change.

## Dashboard Functionality

The dashboard uses React's `useState` Hook to manage completed tasks.

- Displays completed tasks.
- Calculates pending tasks.
- Calculates progress percentage.
- Increases completed tasks when the user clicks the **Complete Task** button.
- Disables the button when all tasks are completed.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/Harini160126/Linkific-Tasks.git
```

### Step 2: Navigate to the React Project

```bash
cd "Linkific-Tasks/Day 5/focusflow-react"
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

## Learning Outcomes

Through this project, I learned:

- How to set up a React application using Vite.
- How to create and organize reusable components.
- How JSX works in React.
- How to pass data using props.
- How to manage component state using `useState`.
- How to understand the `useEffect` Hook.
- How React updates the UI using the Virtual DOM.
- How Single Page Applications work.
- How to convert a traditional HTML and CSS landing page into a React application.
