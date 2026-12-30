function SummaryCards({ total, count, average }) {
  return (
    <div className="summary-container">
      <div className="summary-card">
        <h3>Total Spending</h3>
        <h2>₹{total}</h2>
      </div>
      <div className="summary-card">
        <h3>Total Expenses</h3>
        <h2>{count}</h2>
      </div>
      <div className="summary-card">
        <h3>Average Expense</h3>
        <h2>₹{average.toFixed(2)}</h2>
      </div>
    </div>
  )
}

export default SummaryCards
