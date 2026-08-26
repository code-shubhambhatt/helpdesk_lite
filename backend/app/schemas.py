from enum import Enum
from datetime import datetime

from pydantic import BaseModel, Field


class TicketStatus(str, Enum):
    OPEN = "Open"
    IN_PROGRESS = "In Progress"
    RESOLVED = "Resolved"
    
class TicketPriority(str, Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"
    
class TicketCreate(BaseModel):
    title: str = Field(min_lenght=1)
    description: str | None=None
    status : TicketStatus = TicketStatus.OPEN
    priority : TicketPriority = TicketPriority.MEDIUM
    
class TicketResponse(BaseModel):
    id: int
    title: str
    description: str | None
    status: TicketStatus
    priority: TicketPriority
    created_at: datetime
    
    model_config = {
        "from_attributes": True
    }

class TicketUpdate(BaseModel):
    status: TicketStatus | None = None
    priority: TicketPriority | None = None