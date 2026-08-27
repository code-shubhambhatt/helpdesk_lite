import TicketCard from "./TicketCard";

function TicketList({tickets, onTicketUpdated}){
    return(
        <div>
            {tickets.map((ticket) => (
                <TicketCard
                    key={tickets.id}
                    ticket={ticket}
                    onTicketUpdated={onTicketUpdated}

                />
            ))}
        </div>
    )
}
export default TicketList