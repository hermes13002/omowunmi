"""
Sickle Mom - Screen 3: Post Check-in Reflection & Guidance View.
"""

from __future__ import annotations

import uuid
import streamlit as st

from config import EMOTION_ICONS, MEDICAL_CONCERN_TRIGGERS
from components.hero import render_hero
from components.medical_alert import render_medical_warning
from components.nav import render_nav
from database import get_checkin


def _start_chat(reflection_mode: bool = False, checkin_id: int | None = None) -> None:
    """Initializes chat session parameters and routes to the chat view."""
    st.session_state.page = "chat"
    st.session_state.reflection_mode = reflection_mode
    st.session_state.chat_checkin_id = checkin_id
    st.session_state.chat_session_id = str(uuid.uuid4())
    st.session_state.chat_messages = []
    st.session_state.chat_feedback_saved = False
    st.session_state.show_closing = False


def render_reflection_view(user_id: str) -> None:
    """Renders the immediate post check-in reflection summary and safety alerts."""
    checkin_id = st.session_state.get("reflection_checkin_id")
    latest = get_checkin(user_id, checkin_id) if checkin_id else None

    if latest is None:
        st.session_state.page = "welcome"
        st.rerun()

    render_hero(
        title="Thank you for sharing",
        subtitle="Taking a moment to recognize your feelings matters.",
        icon="💗",
    )

    st.subheader("Your emotional check-in")
    emotion_icon = EMOTION_ICONS.get(latest["emotion"], "💗")
    st.write("**Emotion:**", f"{emotion_icon} {latest['emotion']}")
    st.write("**Intensity:**", f"{latest['intensity']}/5")
    st.write("**Possible trigger:**", latest["trigger"])
    st.caption(f"Saved on {latest['date']}")

    st.info(
        "Your feelings deserve care and understanding. You can take this "
        "check-in into a reflection chat with Omowunmi."
    )

    # Medical triage guardrail
    if latest["trigger"] in MEDICAL_CONCERN_TRIGGERS:
        render_medical_warning(
            "Please contact your healthcare team about this medical concern. "
            "Sickle Mom cannot assess or treat medical symptoms."
        )

    if st.button("💗 Talk to Omowunmi about this", use_container_width=True):
        _start_chat(reflection_mode=True, checkin_id=latest["id"])
        st.rerun()

    if st.button("📖 View my check-in history", use_container_width=True):
        st.session_state.page = "history"
        st.rerun()

    if st.button("Start another check-in", use_container_width=True):
        st.session_state.page = "checkin"
        st.rerun()

    render_nav()
