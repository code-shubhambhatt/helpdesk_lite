function TicketCard({ ticket, onTicketUpdated }) {
    const updateStatus = async (e) => {
        const newStatus = e.target.value

        const response = await fetch(`http://127.0.0.1:8000/api/tickets/${ticket.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                status: newStatus
            })
        })

        if (response.ok) {
            onTicketUpdated()
        }
    }

    return (
        <div className="mt-2 mb-2 rounded-lg bg-white p-5 shadow">
            <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-semibold">{ticket.title}</h2>
                <span className="text-sm font-medium">{ticket.priority}</span>
            </div>

            <p className="mb-4">
                {ticket.description || "No description"}
            </p>

            <label htmlFor={`status-${ticket.id}`} className="mr-2 font-medium">
                Status:
            </label>

            <select
                id={`status-${ticket.id}`}
                value={ticket.status}
                onChange={updateStatus}
                className="rounded border p-1"
            >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
            </select>
        </div>
    )
}

export default TicketCard