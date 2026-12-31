export default function Sidebar({ activeView, onNavigate }) {
  const items = ['dashboard', 'expenses']

  return (
    <aside className="hidden w-48 shrink-0 md:block">
      <nav className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          Workspace
        </p>
        {items.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onNavigate(item)}
            className={`mb-1 w-full rounded-xl px-3 py-3 text-left text-sm font-semibold capitalize transition-colors ${
              activeView === item
                ? 'bg-indigo-100 text-indigo-800'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  )
}
