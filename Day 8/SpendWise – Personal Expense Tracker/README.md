# SpendWise – Personal Expense Tracker 💰

A full-stack personal expense tracking application built using React.js and FastAPI.

## Project Overview

SpendWise helps users track and manage daily expenses. Users can add, view, edit, and delete expense records. The dashboard calculates total spending, number of expenses, and average expense.

## Features

- Add expenses with title, amount, category, and date.
- View, edit, and delete expense records.
- Calculate total spending, expense count, and average expense.
- Update the interface dynamically after CRUD operations.
- React and FastAPI integration.

## Technologies Used

**Frontend:** React.js, JavaScript, Tailwind CSS, Vite

**Backend:** Python, FastAPI, Uvicorn, Pydantic

## Project Structure

```text
SpendWise/
├── backend/
│   ├── main.py
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Content.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Header.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── Sidebar.jsx
    │   │   └── SummaryCards.jsx
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    └── tailwind.config.js
```

## Setup

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/expenses` | Get all expenses |
| POST | `/expenses` | Add an expense |
| PUT | `/expenses/{expense_id}` | Update an expense |
| DELETE | `/expenses/{expense_id}` | Delete an expense |

## Concepts Practised

- Reusable React components.
- Props and state with `useState`.
- React rendering and component-based architecture.
- Tailwind CSS utility classes.
- React `useEffect`.
- JavaScript `map()`, `filter()`, and `reduce()`.
- REST API integration and CRUD operations.

## Current Limitations

- Expense records are stored in a temporary Python list and reset when the backend restarts.
- Database integration and user authentication are not implemented.

## Author

**Harini Asodi**

Project: SpendWise – Personal Expense Tracker

Training: Linkific Internship – Day 8
