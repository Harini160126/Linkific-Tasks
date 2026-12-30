from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

app = FastAPI(title="SpendWise API")

# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Expense data model
class Expense(BaseModel):
    name: str
    category: str
    amount: float
    date: str

# Temporary storage
expenses = [
    {"id": 1, "name": "Lunch", "category": "Food", "amount": 250, "date": "2026-12-30"},
    {"id": 2, "name": "Bus", "category": "Travel", "amount": 50, "date": "2026-12-30"},
    {"id": 3, "name": "Notebook", "category": "Education", "amount": 120, "date": "2026-12-30"}
]

# Home route
@app.get("/")
def home():
    return {"message": "Welcome to SpendWise API"}

# Get all expenses
@app.get("/expenses")
def get_expenses():
    return expenses

# Add expense
@app.post("/expenses")
def add_expense(expense: Expense):
    new_expense = expense.model_dump()
    new_expense["id"] = max(
        (item["id"] for item in expenses), default=0
    ) + 1
    expenses.append(new_expense)
    return new_expense

# Update expense
@app.put("/expenses/{expense_id}")
def update_expense(expense_id: int, updated_expense: Expense):
    for index, expense in enumerate(expenses):
        if expense["id"] == expense_id:
            expenses[index] = {
                "id": expense_id,
                **updated_expense.model_dump()
            }
            return expenses[index]
    raise HTTPException(status_code=404, detail="Expense not found")

# Delete expense
@app.delete("/expenses/{expense_id}")
def delete_expense(expense_id: int):
    for expense in expenses:
        if expense["id"] == expense_id:
            expenses.remove(expense)
            return {"message": "Expense deleted successfully"}
    raise HTTPException(status_code=404, detail="Expense not found")
