export default function SummaryCards({ total, count, average }) {
  const cards = [
    { label: 'Total Spending', value: `₹${Number(total).toFixed(2)}` },
    { label: 'Total Expenses', value: count },
    { label: 'Average Expense', value: `₹${Number(average).toFixed(2)}` },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p className="text-sm font-medium text-slate-500">{card.label}</p>
          <p className="mt-2 text-2xl font-extrabold text-indigo-800">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  )
}
