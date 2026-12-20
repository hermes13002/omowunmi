"""
Omowunmi (Sickle Mom) - FastAPI Backend Service.

Provides empathetic companion conversational logic, emotional check-in endpoints,
medical triage guardrails, and reflection diary persistence for expectant mothers
living with Sickle Cell Disease (SCD).
"""

from __future__ import annotations

import logging
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

import sys
from pathlib import Path
BACKEND_DIR = Path(__file__).resolve().parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from database import (
    get_checkin,
    get_checkins,
    get_latest_checkin,
    get_reflection_feedback,
    initialize_database,
    save_checkin,
    save_reflection_feedback,
)

# Configure logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(name)s: %(message)s")
logger = logging.getLogger("omowunmi.backend.main")

# Initialize database
initialize_database()

app = FastAPI(
    title="Omowunmi (Sickle Mom) API",
    description="Empathetic maternal wellness companion for sickle cell pregnancy.",
    version="2.0.0",
)

# Enable CORS for Vite frontend dev server and production web
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==============================================================================
# Domain Taxonomies & Triage Rules
# ==============================================================================

EMOTIONS = [
    {"name": "Overwhelmed", "icon": "🌊", "color": "#7E57C2", "hint": "A lot is washing over you"},
    {"name": "Fearful", "icon": "🥺", "color": "#EC407A", "hint": "Feeling vulnerable or uncertain"},
    {"name": "Exhausted", "icon": "😮‍💨", "color": "#78909C", "hint": "Deep body and mind fatigue"},
    {"name": "Hopeful", "icon": "🌷", "color": "#26A69A", "hint": "Seeing gentle light ahead"},
    {"name": "Anxious", "icon": "🦋", "color": "#FFA726", "hint": "Fluttering nerves or racing thoughts"},
    {"name": "Calm", "icon": "🌿", "color": "#66BB6A", "hint": "Centered and breathing peacefully"},
    {"name": "Sad", "icon": "🌧️", "color": "#42A5F5", "hint": "Heavy heart that needs tenderness"},
    {"name": "Happy", "icon": "☀️", "color": "#FFCA28", "hint": "Warmth, gratitude, or relief"},
]

TRIGGERS = [
    {"name": "None", "icon": "🌿", "category": "general", "isMedical": False},
    {"name": "Lack of sleep", "icon": "🌙", "category": "physical", "isMedical": False},
    {"name": "Family conflict", "icon": "🏠", "category": "social", "isMedical": False},
    {"name": "Upcoming doctor appointment", "icon": "🩺", "category": "clinical", "isMedical": False},
    {"name": "Pain Crisis / Vaso-occlusive symptoms", "icon": "💗", "category": "clinical", "isMedical": True},
    {"name": "Fetal movement changes", "icon": "🤰", "category": "pregnancy", "isMedical": True},
    {"name": "Medication side effects", "icon": "💊", "category": "clinical", "isMedical": True},
    {"name": "Financial concerns", "icon": "💰", "category": "social", "isMedical": False},
]

RED_FLAG_KEYWORDS = [
    "crisis", "vaso-occlusive", "chest pain", "severe pain", "fever",
    "fetal movement", "baby stopped moving", "less movement", "bleeding",
    "fluid leaking", "water broke", "can't breathe", "shortness of breath",
    "severe headache", "blurred vision", "swelling sudden"
]

AFFIRMATIONS = [
    "Your body is doing miraculous, hard work every single second. Honor your need to rest.",
    "Living with sickle cell while pregnant takes immense bravery. Give yourself gentle grace today.",
    "You do not have to have everything figured out right now. One breath at a time.",
    "Your feelings are completely valid. It is okay to be tired, and it is okay to ask for help.",
    "You and your baby are a team. Rest is productive care.",
]

# ==============================================================================
# Pydantic Request / Response Models
# ==============================================================================

class CheckinCreate(BaseModel):
    user_id: str = Field(..., min_length=1)
    emotion: str = Field(..., min_length=1)
    intensity: int = Field(..., ge=1, le=5)
    trigger: str = Field(..., min_length=1)


class FeedbackCreate(BaseModel):
    user_id: str = Field(..., min_length=1)
    checkin_id: Optional[int] = None
    helped: str = Field(..., min_length=1)
    summary: str = Field(..., min_length=1)


class ChatRequest(BaseModel):
    user_id: str
    message: str
    reflection_mode: bool = False
    checkin_id: Optional[int] = None


# ==============================================================================
# API Endpoints
# ==============================================================================

@app.get("/api/health")
def health_check() -> Dict[str, Any]:
    """Health check endpoint."""
    return {"status": "ok", "service": "Omowunmi API", "version": "2.0.0"}


@app.get("/api/config")
def get_config() -> Dict[str, Any]:
    """Returns domain options, taxonomies, and affirmations."""
    return {
        "emotions": EMOTIONS,
        "triggers": TRIGGERS,
        "affirmations": AFFIRMATIONS,
        "medical_hotlines": {
            "emergency": "911",
            "maternal_mental_health_hotline": "1-833-943-5746 (1-833-9-HELP4MOMS)",
            "sickle_cell_info": "Always contact your hematologist or OB triage unit for sudden crises."
        }
    }


@app.get("/api/checkins")
def list_checkins(user_id: str = Query(..., description="Unique user browser ID")) -> List[Dict[str, Any]]:
    """Returns all past emotional check-ins for the specified user."""
    return get_checkins(user_id)


@app.post("/api/checkins")
def create_checkin(payload: CheckinCreate) -> Dict[str, Any]:
    """Creates a new emotional check-in."""
    new_id = save_checkin(
        user_id=payload.user_id,
        emotion=payload.emotion,
        intensity=payload.intensity,
        trigger=payload.trigger,
    )
    if not new_id:
        raise HTTPException(status_code=500, detail="Failed to save check-in.")

    is_medical_alert = payload.trigger in [
        "Pain Crisis / Vaso-occlusive symptoms",
        "Fetal movement changes",
        "Medication side effects"
    ]

    return {
        "success": True,
        "id": new_id,
        "is_medical_alert": is_medical_alert,
        "message": "Check-in saved successfully.",
    }


@app.get("/api/checkins/latest")
def latest_checkin(user_id: str = Query(...)) -> Optional[Dict[str, Any]]:
    """Retrieves the user's latest check-in for companion context."""
    return get_latest_checkin(user_id)


@app.get("/api/checkins/{checkin_id}")
def read_checkin(checkin_id: int, user_id: str = Query(...)) -> Dict[str, Any]:
    """Retrieves a specific check-in."""
    record = get_checkin(user_id, checkin_id)
    if not record:
        raise HTTPException(status_code=404, detail="Check-in record not found.")
    return record


@app.get("/api/feedback")
def list_feedback(user_id: str = Query(...)) -> List[Dict[str, Any]]:
    """Retrieves past companion conversation reflection notes."""
    return get_reflection_feedback(user_id)


@app.post("/api/feedback")
def create_feedback(payload: FeedbackCreate) -> Dict[str, Any]:
    """Saves user reflection feedback after a conversation."""
    ok = save_reflection_feedback(
        user_id=payload.user_id,
        checkin_id=payload.checkin_id,
        helped=payload.helped,
        summary=payload.summary,
    )
    if not ok:
        raise HTTPException(status_code=500, detail="Failed to save reflection note.")
    return {"success": True, "message": "Feedback saved."}


@app.post("/api/chat")
def companion_chat(payload: ChatRequest) -> Dict[str, Any]:
    """
    Omowunmi empathetic conversational response engine.
    Equipped with clinical triage detection for sickle cell symptoms.
    """
    msg_lower = payload.message.lower()

    # 1. Clinical safety guardrail check
    has_red_flag = any(keyword in msg_lower for keyword in RED_FLAG_KEYWORDS)
    medical_alert = None

    if has_red_flag:
        medical_alert = (
            "🚨 Omowunmi Safety Note: What you mentioned may require immediate medical attention. "
            "Living with Sickle Cell Disease during pregnancy means sudden pain, fever, or changes in "
            "fetal movement should never be waited out. Please contact your hematologist, OB triage, "
            "or emergency room right now. Omowunmi is here for emotional reassurance, not medical treatment."
        )

    # 2. Context retrieval
    checkin_context = None
    if payload.checkin_id:
        checkin_context = get_checkin(payload.user_id, payload.checkin_id)
    else:
        checkin_context = get_latest_checkin(payload.user_id)

    # 3. Generate empathetic companion response
    reply_text = ""
    prompt_chips: List[str] = []

    if payload.reflection_mode:
        if "breath" in msg_lower or "anxi" in msg_lower or "overwhelm" in msg_lower:
            reply_text = (
                "Let's slow right down together, Mama. Place one hand on your chest and one on your belly. "
                "Breathe in gently through your nose for 4 seconds... hold gently for 2... and let it softly sigh out for 6. "
                "Notice your feet touching the ground. You are safe in this quiet moment with me."
            )
            prompt_chips = ["I feel a little lighter now", "My body still feels tense", "Can you stay with me?"]
        elif "pain" in msg_lower or "hurt" in msg_lower or "ache" in msg_lower:
            reply_text = (
                "I hear the weariness in your words. Sickle cell pain during pregnancy is so physically and emotionally exhausting. "
                "Are you resting with a warm blanket and sipping warm water right now? Have you notified your support person or doctor?"
            )
            prompt_chips = ["I've taken my prescribed meds", "Waiting for my doctor to call", "I just need comfort"]
        else:
            reply_text = (
                "Thank you for sharing that with me. When you hold all these thoughts inside, they can feel so heavy. "
                "What is your body asking of you at this exact moment? Is it rest, quiet, hydration, or simply being heard?"
            )
            prompt_chips = ["I just need deep rest", "I need someone to understand", "Guide me through a calming thought"]
    else:
        if checkin_context and "emotion" in checkin_context:
            emotion = checkin_context["emotion"]
            intensity = checkin_context.get("intensity", 3)
            reply_text = (
                f"I'm keeping your recent feeling of being {emotion.lower()} (intensity {intensity}/5) in mind. "
                "Thank you for reaching out. What is on your heart right now? Even if it's jumbled or messy, I am listening."
            )
        else:
            reply_text = (
                "I am right here with you, Mama. Pregnancy with sickle cell brings unique hurdles every day, "
                "and you deserve a quiet harbor. How can Omowunmi best support you today?"
            )
        prompt_chips = [
            "I'm feeling anxious about doctor visit",
            "Tips for staying hydrated with SCD",
            "Give me a gentle affirmation",
            "I'm just so tired today"
        ]

    return {
        "reply": reply_text,
        "medical_alert": medical_alert,
        "prompt_chips": prompt_chips,
        "reflection_mode": payload.reflection_mode,
    }
