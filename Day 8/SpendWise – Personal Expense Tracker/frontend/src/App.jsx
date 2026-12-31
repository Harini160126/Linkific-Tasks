import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar'
import Content from './components/Content'

const API_URL = 'http://127.0.0.1:8000/expenses'

export default function App() {
  const [expenses, setExpenses] = useState([])
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [date, setDate] = useState('')
  const [editId, setEditId] = useState(null)
  const [activeView, setActiveView] = useState('dashboard')

  useEffect(() => {
    fetch(API_URL).then(response => response.json()).then(setExpenses).catch(console.error)
  }, [])

  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0)
  const resetForm = () => { setTitle(''); setAmount(''); setCategory('Food'); setDate(''); setEditId(null) }

  const addExpense = async () => {
    if (!title.trim() || !amount || !date || Number(amount) <= 0) return alert('Enter valid expense details')
    const response = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: title, amount: Number(amount), category, date }) })
    if (!response.ok) return alert('Could not add expense')
    const saved = await response.json()
    setExpenses(old => [...old, saved]); resetForm()
  }

  const updateExpense = async () => {
    if (!title.trim() || !amount || !date || Number(amount) <= 0) return alert('Enter valid expense details')
    const response = await fetch(`${API_URL}/${editId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: title, amount: Number(amount), category, date }) })
    if (!response.ok) return alert('Could not update expense')
    const saved = await response.json()
    setExpenses(old => old.map(item => item.id === editId ? saved : item)); resetForm()
  }

  const editExpense = item => {
    setEditId(item.id); setTitle(item.name); setAmount(String(item.amount)); setCategory(item.category); setDate(item.date || ''); setActiveView('expenses')
  }

  const deleteExpense = async id => {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    if (!response.ok) return alert('Could not delete expense')
    setExpenses(old => old.filter(item => item.id !== id))
    if (editId === id) resetForm()
  }

  return <div className="min-h-screen bg-slate-100 text-slate-800">
    <Header />
    <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      <main className="min-w-0 flex-1">
        <Content activeView={activeView} expenses={expenses} total={total} count={expenses.length} average={expenses.length ? total / expenses.length : 0}
          title={title} amount={amount} category={category} date={date} editId={editId}
          setTitle={setTitle} setAmount={setAmount} setCategory={setCategory} setDate={setDate}
          onAdd={addExpense} onUpdate={updateExpense} onCancel={resetForm} onEdit={editExpense} onDelete={deleteExpense} />
      </main>
    </div>
    <Footer />
  </div>
}
