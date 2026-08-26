from fastapi import FastAPI

from .database import Base, engine
from . import models
from .routes import tickets

Base.metadata.create_all(bind=engine)


app = FastAPI()


app.include_router(tickets.router)


@app.get("/")
def root():
    return {"message": "HelpDesk Lite API"}
