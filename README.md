# HelpDesk Lite

A lightweight single-page support ticket dashboard built with FastAPI, SQLite, SQLAlchemy, React, Vite, and Tailwind CSS.

## Features

- View support tickets
- Create tickets with title, description, and priority
- Update ticket status
- Filter tickets by status
- Loading and error states
- Basic title validation

## Project Structure

```text
helpdesk_lite/
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   │   └── tickets.py
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   └── main.py
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── CreateTicket.jsx
    │   │   ├── TicketCard.jsx
    │   │   └── TicketList.jsx
    │   └── App.jsx
    └── package.json
```

## Tech Stack

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic

### Frontend
- React
- Vite
- Tailwind CSS

## Running the Backend

From the `backend` directory:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API runs at:

`http://127.0.0.1:8000`

Swagger API documentation:

`http://127.0.0.1:8000/docs`

## Running the Frontend

From the `frontend` directory:

```powershell
npm install
npm run dev
```

The frontend normally runs at:

`http://localhost:5173`

Run the backend and frontend together for the full application.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tickets` | Get all tickets |
| GET | `/api/tickets?status=Open` | Filter tickets by status |
| POST | `/api/tickets` | Create a ticket |
| PUT | `/api/tickets/{ticket_id}` | Update ticket status or priority |

## Architecture

The backend separates SQLAlchemy models, Pydantic schemas, database configuration, and API routes.

FastAPI dependency injection is used to provide a SQLAlchemy database session to route handlers.

The frontend keeps ticket state in `App.jsx`. Child components receive ticket data and callback functions through props.

After creating or updating a ticket, the frontend fetches the latest ticket list again. This keeps the backend as the source of truth and keeps the implementation simple for the scope of this assignment.

CORS is configured in FastAPI so the local React development server can communicate with the backend.

## Validation and Error Handling

Pydantic schemas validate ticket data on the API side. The frontend prevents submission when the title is empty and displays an error message.

The ticket list also handles failed API requests with a user-facing error state.

## Future Improvements

- Automated tests
- Pagination for larger ticket lists
- Authentication
- Real-time updates using WebSockets
