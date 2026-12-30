import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import SummaryCards from './components/SummaryCards'

const API_URL = "http://127.0.0.1:8000/expenses"

function App() {
  const [expenses, setExpenses] = useState([])
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("Food")
  const [date, setDate] = useState("")
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch expenses")
        return response.json()
      })
      .then((data) => setExpenses(data))
      .catch((error) => console.error("Fetch error:", error))
  }, [])

  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0)
  const count = expenses.length
  const average = count > 0 ? total / count : 0

  const resetForm = () => {
    setTitle("")
    setAmount("")
    setCategory("Food")
    setDate("")
    setEditId(null)
  }

  const handleAddExpense = async () => {
    if (!title.trim() || !amount || !date || Number(amount) <= 0) {
      alert("Please enter valid expense details")
      return
    }

    const newExpense = { name: title, category, amount: Number(amount), date }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newExpense)
      })
      if (!response.ok) throw new Error("Failed to add expense")
      const savedExpense = await response.json()
      setExpenses((previous) => [...previous, savedExpense])
      resetForm()
    } catch (error) {
      console.error("Add error:", error)
      alert("Could not add expense")
    }
  }

  const handleDeleteExpense = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to delete expense")
      setExpenses((previous) => previous.filter((expense) => expense.id !== id))
      if (editId === id) resetForm()
    } catch (error) {
      console.error("Delete error:", error)
      alert("Could not delete expense")
    }
  }

  const handleEditExpense = (expense) => {
    setEditId(expense.id)
    setTitle(expense.name)
    setAmount(String(expense.amount))
    setCategory(expense.category)
    setDate(expense.date || "")
  }

  const handleUpdateExpense = async () => {
    if (!title.trim() || !amount || !date || Number(amount) <= 0) {
      alert("Please enter valid expense details")
      return
    }

    const updatedExpense = { name: title, category, amount: Number(amount), date }

    try {
      const response = await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedExpense)
      })
      if (!response.ok) throw new Error("Failed to update expense")
      const savedExpense = await response.json()
      setExpenses((previous) =>
        previous.map((expense) => expense.id === editId ? savedExpense : expense)
      )
      resetForm()
    } catch (error) {
      console.error("Update error:", error)
      alert("Could not update expense")
    }
  }

  return (
    <div>
      <Navbar />
      <h1>SpendWise</h1>
      <SummaryCards total={total} count={count} average={average} />

      <div className="expense-form">
        <input type="text" placeholder="Enter expense title" value={title}
          onChange={(e) => setTitle(e.target.value)} />
        <input type="number" placeholder="Enter amount" value={amount}
          onChange={(e) => setAmount(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Education">Education</option>
          <option value="Other">Other</option>
        </select>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button onClick={editId === null ? handleAddExpense : handleUpdateExpense}>
          {editId === null ? "Add Expense" : "Save Changes"}
        </button>
        {editId !== null && <button onClick={resetForm}>Cancel</button>}
      </div>

      <div className="expense-list">
        {expenses.length === 0 ? (
          <p>No expenses found. Add your first expense!</p>
        ) : (
          expenses.map((expense) => (
            <div className="expense-card" key={expense.id}>
              <h2>{expense.name}</h2>
              <p>Category: {expense.category}</p>
              <h3>₹{expense.amount}</h3>
              <p>Date: {expense.date}</p>
              <button onClick={() => handleEditExpense(expense)}>Edit</button>
              <button onClick={() => handleDeleteExpense(expense.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default App
