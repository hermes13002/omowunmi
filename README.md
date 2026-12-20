# Sickle Mom (Omowunmi) — Maternal Wellness Sanctuary 💗

An empathetic emotional wellness platform and companion designed for expectant mothers living with **Sickle Cell Disease (SCD)**, featuring **Omowunmi**.

---

## 🌟 Modern Architecture Overview

The application features a modern, responsive web application backed by a FastAPI service and SQLite database:

```text
omowunmi/
├── backend/                  # FastAPI Application Layer
│   ├── main.py               # REST API, companion conversational engine & triage logic
│   └── database.py           # SQLite repository layer (WAL mode, shared database)
│
├── web/                      # Modern React + Vite Frontend
│   ├── src/
│   │   ├── api.js            # API client & local identity persistence
│   │   ├── index.css         # "Maternal Sanctuary" design system & responsive tokens
│   │   ├── App.jsx           # Root layout with desktop navigation & mobile dock
│   │   ├── components/
│   │   │   └── TriageModal.jsx   # Clinical red flags & emergency hotline modal
│   │   └── views/
│   │       ├── HomeView.jsx      # Sanctuary hub with daily affirmations & greeting
│   │       ├── CheckinView.jsx   # 3-step check-in with pulsating Intensity Aura
│   │       ├── ChatView.jsx      # Omowunmi companion chat with Reflection Mode
│   │       └── HistoryView.jsx   # Emotional diary & printable Doctor Visit Report
│   ├── index.html            # Google Fonts (Fraunces + Plus Jakarta Sans)
│   └── vite.config.js        # Vite dev server with /api proxy to FastAPI
│
├── frontend/                 # Legacy Streamlit prototype (kept intact as backup)
│   ├── app.py
│   └── sickle_mom.db         # Persistent SQLite database shared with backend
│
└── README.md
```

---

## 🚀 How to Run the Modern Web Application

### 1. Start the FastAPI Backend

Open a terminal and activate your virtual environment:

```bash
# Windows
.venv\Scripts\activate

# Start the API server on port 8000
python -m uvicorn backend.main:app --port 8000 --reload
```

The API will be available at `http://127.0.0.1:8000` with Swagger docs at `http://127.0.0.1:8000/docs`.

### 2. Start the Modern Web Frontend

In a second terminal:

```bash
cd web
npm install
npm run dev
```

The web application will open at `http://localhost:5173/`.

---

## 🎨 Key Features & Design Highlights

- **"Maternal Sanctuary" Theme:** Warm velvet plum (`#813F59`), rose blush (`#F4B6CC`), soft alabaster surfaces, and organic glassmorphism.
- **Editorial Typography:** Google Fonts `Fraunces` (warm display serif) paired with `Plus Jakarta Sans` (ultra-legible humanist sans).
- **Stepped Emotional Check-in:** Multi-step wizard featuring an interactive glowing **Intensity Aura** that dynamically deepens in color warmth and breathing pulse.
- **Context-Aware Omowunmi Companion:** Companion chat with Reflection Mode toggle, prompt chips, and medical triage safety notices.
- **Doctor Visit Report:** 1-click printable summary formatted for prenatal and hematology appointments.
- **Full Responsiveness:** Desktop navigation pill bar smoothly converts to a floating bottom navigation dock on mobile screens.
