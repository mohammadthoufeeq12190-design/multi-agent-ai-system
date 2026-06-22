from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from langchain_ollama import ChatOllama
from langchain_core.messages import HumanMessage
import time

# -----------------------------
# Initialize FastAPI app
# -----------------------------
app = FastAPI(title="Multi-Agent AI System")

# -----------------------------
# Enable CORS
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Request Schema
# -----------------------------
class TaskRequest(BaseModel):
    task: str


# -----------------------------
# Streaming Endpoint
# -----------------------------
@app.get("/run-agent-stream")
def run_agent_stream(task: str):

    llm = ChatOllama(
        model="phi3:mini",
        temperature=0.2,
        base_url="http://host.docker.internal:11434",
        streaming=True,
    )

    def generate():
        messages = [HumanMessage(content=task)]

        for chunk in llm.stream(messages):
            if chunk.content:
                yield f"data: {chunk.content}\n\n"

    return StreamingResponse(generate(), media_type="text/event-stream")


# -----------------------------
# Health Check
# -----------------------------
@app.get("/")
def health_check():
    return {"status": "Streaming AI API running"}