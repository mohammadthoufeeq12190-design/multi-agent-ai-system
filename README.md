# 🚀 Multi-Agent AI System

A production-style **Multi-Agent AI Orchestration System** built with **FastAPI, LangGraph, React, Docker, Redis, and Ollama**.

This project demonstrates modern AI engineering concepts including **multi-agent orchestration, streaming AI responses, containerized deployment, and real-time frontend communication**.

---

## 🖼️ Project Overview

<p align="center">
  <img src="assets/project-overview.png" alt="Project Overview" width="100%">
</p>

---

# 📌 Project Overview

The application implements a multi-agent architecture where different AI agents collaborate to process user requests.

The system includes:

- 🧠 Multi-Agent Orchestration using LangGraph
- ⚡ Real-Time Streaming Responses (SSE)
- 🚀 FastAPI Backend
- 💻 React + Tailwind Frontend
- 🐳 Dockerized Deployment
- 🔄 Redis Integration
- 🤖 Local LLM using Ollama

This project showcases the design and implementation of a scalable AI workflow using modern backend engineering practices.

---

# ✨ Features

- Multi-Agent Workflow
- LangGraph State Management
- FastAPI REST API
- React Dashboard
- Streaming AI Responses
- Redis Integration
- Docker Compose Support
- Modular Backend Architecture
- Real-Time Communication
- Clean UI built with Tailwind CSS

---

# 🏗️ Tech Stack

### Backend

- Python
- FastAPI
- LangGraph
- Uvicorn
- Redis
- Ollama

### Frontend

- React
- Vite
- Tailwind CSS

### DevOps

- Docker
- Docker Compose

---

# 📂 Project Structure

```text
multi-agent-orchestrator/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── src/
│   ├── api.py
│   ├── llm.py
│   ├── orchestration/
│   ├── observability/
│   └── review/
│
├── docker/
│   └── Dockerfile
│
├── assets/
│   └── project-overview.png
│
├── docker-compose.yml
├── requirements.txt
└── README.md
```

---

# 🚀 Getting Started

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/mohammadthoufeeq12190-design/multi-agent-ai-system.git

cd multi-agent-ai-system
```

---

## 2️⃣ Create Virtual Environment

```bash
python -m venv venv
```

### Windows

```bash
venv\Scripts\activate
```

---

## 3️⃣ Install Backend Dependencies

```bash
pip install -r requirements.txt
```

---

## 4️⃣ Install Frontend Dependencies

```bash
cd frontend

npm install
```

---

## 5️⃣ Install Ollama

Download Ollama:

https://ollama.com/download

Pull the required model:

```bash
ollama pull llama3
```

Start Ollama:

```bash
ollama serve
```

---

## 6️⃣ Run with Docker

```bash
docker compose up --build
```

---

## Application URLs

Backend API

```
http://localhost:8010
```

Frontend

```
http://localhost:5173
```

---

# 🔄 System Workflow

```text
User
   │
   ▼
React Frontend
   │
   ▼
FastAPI Backend
   │
   ▼
LangGraph Orchestrator
   │
   ▼
AI Agents
   │
   ▼
Ollama LLM
   │
   ▼
Streaming Response
   │
   ▼
Frontend Dashboard
```

---

# 📸 Screenshots

The project overview image above illustrates the overall architecture, workflow, user interface, and technology stack of the system.

---

# 📈 Future Improvements

- User Authentication
- Conversation History
- Vector Database Integration
- Retrieval-Augmented Generation (RAG)
- Multi-Model Support (Gemini, GPT, Claude)
- Agent Analytics Dashboard
- Kubernetes Deployment
- CI/CD Pipeline
- Monitoring & Observability

---

# 👨‍💻 Author

**Syed Thoufeeq**

AI Engineer | Machine Learning | Generative AI

GitHub:

https://github.com/mohammadthoufeeq12190-design

LinkedIn:

_Add your LinkedIn profile here_

---

# ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.

It helps others discover the project and supports future development.