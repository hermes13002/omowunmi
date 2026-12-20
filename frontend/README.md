# Sickle Mom - Maternal Wellness Platform 💗

An empathetic emotional wellness platform designed for expectant mothers living with Sickle Cell Disease (SCD), featuring **Omowunmi** as a supportive companion.

---

## 📁 Beginner-Friendly Modular Architecture

The application is structured into clean, isolated modules following professional Python standards:

```text
omowunmi/
├── frontend/
│   ├── app.py                  # Main entry point & view router (~100 lines)
│   ├── config.py               # All text copy, emotions, triggers, and color tokens
│   ├── database.py             # SQLite repository layer (checkins, feedback, indexing)
│   ├── styles.py               # Google Fonts, glassmorphism, animations, and responsive CSS
│   │
│   ├── components/             # Reusable UI widgets
│   │   ├── __init__.py
│   │   ├── nav.py              # Pill navigation buttons
│   │   ├── hero.py             # Gradient banners, image heroes, and decorative strips
│   │   ├── chat_bubble.py      # Conversation message bubbles
│   │   └── medical_alert.py    # Clinical triage and safety warning notices
│   │
│   ├── views/                  # Dedicated screen views
│   │   ├── __init__.py
│   │   ├── welcome.py          # Screen 1: Welcome & sanctuary landing
│   │   ├── checkin.py          # Screen 2: Emotional check-in flow
│   │   ├── reflection.py       # Screen 3: Post-checkin summary & triage
│   │   ├── chat.py             # Screen 4: Companion chat with Omowunmi
│   │   └── history.py          # Screen 5: Historical diary & logs
│   │
│   ├── image_background.jpg    # Watercolor floral background artwork
│   └── requirements.txt        # Python dependencies
│
├── .gitignore                  # Git rules for databases, virtual environments, and caches
└── README.md
```

---

## 🎯 Quick Guide for the Project Owner

- **Want to add or edit emotions, triggers, or labels?**  
  Open [`frontend/config.py`](file:///c:/Users/Excelsior_13/ProjectFiles/collab_projects/omowunmi/frontend/config.py).
- **Want to edit what happens on the Welcome screen?**  
  Open [`frontend/views/welcome.py`](file:///c:/Users/Excelsior_13/ProjectFiles/collab_projects/omowunmi/frontend/views/welcome.py).
- **Want to customize the Check-in questions or slider?**  
  Open [`frontend/views/checkin.py`](file:///c:/Users/Excelsior_13/ProjectFiles/collab_projects/omowunmi/frontend/views/checkin.py).
- **Want to customize the Chat screen?**  
  Open [`frontend/views/chat.py`](file:///c:/Users/Excelsior_13/ProjectFiles/collab_projects/omowunmi/frontend/views/chat.py).
- **Want to modify colors, fonts, or styling?**  
  Open [`frontend/styles.py`](file:///c:/Users/Excelsior_13/ProjectFiles/collab_projects/omowunmi/frontend/styles.py).
- **Want to inspect how data is saved to SQLite?**  
  Open [`frontend/database.py`](file:///c:/Users/Excelsior_13/ProjectFiles/collab_projects/omowunmi/frontend/database.py).

---

## 🚀 How to Run

```bash
# 1. Activate your virtual environment
.venv\Scripts\activate

# 2. Run the application
streamlit run frontend/app.py
```
