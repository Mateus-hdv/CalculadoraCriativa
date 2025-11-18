from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware

class Entry(BaseModel):
    expr: str
    result: str
    ts: int

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

HISTORY: List[Entry] = []

@app.get('/history')
def get_history():
    return HISTORY

@app.post('/history')
def post_history(entry: Entry):
    HISTORY.insert(0, entry)
    if len(HISTORY) > 200:
        HISTORY.pop()
    return {"status": "ok"}