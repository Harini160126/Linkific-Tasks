from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()


class Task(BaseModel):
    title: str


@app.get("/")
def home():
    return {"message": "Welcome to FocusFlow API!"}


@app.post("/tasks")
def create_task(task: Task):
    return {
        "message": "Task created successfully!",
        "task": task.title
    }
