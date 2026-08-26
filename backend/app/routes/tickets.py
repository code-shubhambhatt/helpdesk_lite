from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import Ticket
from ..schemas import TicketResponse, TicketCreate, TicketStatus, TicketUpdate

router = APIRouter(
    prefix="/api/tickets",
    tags=["tickets"],
)


@router.get("", response_model=list[TicketResponse])
def get_tickets(status: TicketStatus | None = None, db: Session = Depends(get_db)):
    query = db.query(Ticket)

    if status:
        query = query.filter(Ticket.status == status)

    return query.all()


@router.post("", response_model=TicketResponse, status_code=201)
def create_ticket(ticket: TicketCreate, db: Session = Depends(get_db)):
    new_ticket = Ticket(**ticket.model_dump())

    db.add(new_ticket)
    db.commit()
    db.refresh(new_ticket)

    return new_ticket


@router.put("/{ticket_id}", response_model=TicketResponse)
def update_ticket(ticket_id: int, data: TicketUpdate, db: Session = Depends(get_db)):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    if data.status is not None:
        ticket.status = data.status.value

    if data.priority is not None:
        ticket.priority = data.priority.value

    db.commit()
    db.refresh(ticket)

    return ticket
