
import { useState } from 'react'

function Dashboard() {
    const [completed, setCompleted] = useState(8)

    const total = 10
    const pending = total - completed
    const progress = (completed / total) * 100

    return (
        <section>
            <h2>Your Productivity Dashboard</h2>

            <h3>Tasks Completed</h3>
            <p>{completed} / {total}</p>

            <h3>Progress</h3>
            <p>{progress}%</p>

            <h3>Pending Tasks</h3>
            <p>{pending}</p>

            <button
                onClick={() => {
                if (completed < total) {
                    setCompleted(completed + 1)
                }
                }}
                disabled={completed === total }
                >
                {completed === total ? "All Tasks Completed!" : "Complete Task"}
            </button>
        </section>
    )
}

export default Dashboard
