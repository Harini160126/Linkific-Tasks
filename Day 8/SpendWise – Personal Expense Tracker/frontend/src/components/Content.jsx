import SummaryCards from './SummaryCards'

export default function Content({
  activeView,
  expenses,
  total,
  count,
  average,
  title,
  amount,
  category,
  date,
  editId,
  setTitle,
  setAmount,
  setCategory,
  setDate,
  onAdd,
  onUpdate,
  onCancel,
  onEdit,
  onDelete,
}) {
  const fieldClass =
    'w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'

  return (
    <section>
      <div className="mb-6">
        <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
          Overview
        </p>
        <h2 className="mt-1 text-3xl font-extrabold text-slate-900">
          {activeView === 'dashboard' ? 'Dashboard' : 'Manage expenses'}
        </h2>
        <p className="mt-2 text-slate-500">
          A simple view of where your money goes.
        </p>
      </div>

      {activeView === 'dashboard' && (
        <SummaryCards total={total} count={count} average={average} />
      )}

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-xl font-bold">
          {editId === null ? 'Add an expense' : 'Update expense'}
        </h3>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <input
            className={fieldClass}
            placeholder="Expense title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <input
            className={fieldClass}
            type="number"
            min="0"
            placeholder="Amount (₹)"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
          <select
            className={fieldClass}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Education</option>
            <option>Other</option>
          </select>
          <input
            className={fieldClass}
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />

          <div className="flex gap-2 sm:col-span-2 xl:col-span-4">
            <button
              type="button"
              onClick={editId === null ? onAdd : onUpdate}
              className="rounded-xl bg-indigo-700 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-800"
            >
              {editId === null ? 'Add Expense' : 'Save Changes'}
            </button>
            {editId !== null && (
              <button
                type="button"
                onClick={onCancel}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm hover:bg-slate-50"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-xl font-bold">
          Recent expenses ({expenses.length})
        </h3>

        {expenses.length === 0 ? (
          <p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">
            No expenses found. Add your first expense!
          </p>
        ) : (
          <div className="space-y-3">
            {expenses.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h4 className="font-bold">{item.name}</h4>
                  <p className="text-xs text-slate-500">
                    {item.category} · {item.date}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <b className="text-lg text-indigo-700">
                    ₹{Number(item.amount).toFixed(2)}
                  </b>
                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    className="text-sm font-semibold text-indigo-700"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    className="text-sm font-semibold text-rose-600"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
