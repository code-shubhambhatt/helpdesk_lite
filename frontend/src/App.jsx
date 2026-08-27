import { useEffect, useState } from "react"
import TicketList from "./components/TicketList"
import CreateTicket from "./components/CreateTicket"

function App() {
    const [tickets, setTickets] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [statusFilter, setStatusFilter] = useState("")

    const fetchTickets = (status = "") => {
        const url = status
            ? `http://127.0.0.1:8000/api/tickets?status=${status}`
            : "http://127.0.0.1:8000/api/tickets"

        fetch(url)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch tickets")
                }
                return response.json()
            })
            .then((data) => {
                setTickets(data)
                setLoading(false)
            })
            .catch((error) => {
                setError(error.message)
                setLoading(false)
            })
    }

    useEffect(() => {
        fetchTickets()
    }, [])

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <CreateTicket onTicketCreated={() => fetchTickets(statusFilter)} />

            <h1 className="mb-6 text-3xl font-bold">Helpdesk Lite</h1>

            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p>{error}</p>
            ) : (
                <>
                    <select
                        value={statusFilter}
                        onChange={(e) => {
                            setStatusFilter(e.target.value)
                            fetchTickets(e.target.value)
                        }}
                        className="mb-4 rounded border p-2"
                    >
                        <option value="">All Tickets</option>
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>

                    <TicketList
						tickets={tickets}
						onTicketUpdated={() => fetchTickets(statusFilter)}
					/>
                </>
            )}
        </div>
    )
}

export default App