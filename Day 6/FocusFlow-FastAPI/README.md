# Day 6 – FastAPI Fundamentals

## Project: FocusFlow FastAPI

### Objective
Learn backend API development using FastAPI and understand how clients communicate with servers.

### Concepts Learned
- FastAPI installation and setup
- API routing and endpoints
- GET and POST requests
- JSON request and response
- Pydantic models and data validation
- REST API fundamentals
- HTTP methods
- Client-server communication
- Fetch API fundamentals

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns welcome message |
| POST | `/tasks` | Receives task title |

### Tools Used
- Python
- FastAPI
- Uvicorn
- Postman
- VS Code

### DSA Practice
- Reverse a List
- Find Maximum Number
- Merge Two Sorted Arrays
- Remove Duplicates

### How to Run

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

Open `http://127.0.0.1:8000/docs` to explore the API documentation.
