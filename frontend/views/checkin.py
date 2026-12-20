"""
Sickle Mom - Screen 2: Emotional Check-in View.
"""

from __future__ import annotations

import uuid
import streamlit as st

from config import EMOTIONS, EMOTION_ICONS, TRIGGERS, TRIGGER_ICONS, INTENSITY_LABELS
from components.hero import render_image_hero, render_image_strip
from components.nav import render_nav
from database import save_checkin


def _start_chat(reflection_mode: bool = False, checkin_id: int | None = None) -> None:
    """Initializes chat session parameters and routes to the chat view."""
    st.session_state.page = "chat"
    st.session_state.reflection_mode = reflection_mode
    st.session_state.chat_checkin_id = checkin_id
    st.session_state.chat_session_id = str(uuid.uuid4())
    st.session_state.chat_messages = []
    st.session_state.chat_feedback_saved = False
    st.session_state.show_closing = False


def render_checkin_view(user_id: str, background_uri: str) -> None:
    """Renders the step-by-step emotional check-in experience."""
    # Banner with floral artwork overlay
    render_image_hero(
        title="Your feelings matter",
        subtitle="Let's take a little moment for you.<br>There are no wrong feelings here.",
        background_uri=background_uri,
    )

    # Progress Indicator
    st.progress(0.5, text="Your check-in · Step 1 of 2")

    # Card 1: Emotion selection
    with st.container(border=True):
        st.subheader("How are you feeling today?")
        st.markdown(
            '<p class="section-intro">'
            'Choose the emotion that feels closest to what you are experiencing.'
            '</p>',
            unsafe_allow_html=True
        )

        selected_emotion = st.radio(
            "Choose one emotion",
            options=EMOTIONS,
            format_func=lambda emotion: f"{EMOTION_ICONS.get(emotion, '💗')}  {emotion}",
            index=None,
            key="selected_emotion",
            label_visibility="collapsed"
        )

    # Decorative image strip
    render_image_strip("Take your time", background_uri)

    # Card 2: Intensity slider
    with st.container(border=True):
        st.subheader("How intense is this feeling?")
        intensity = st.slider(
            "Move the slider to reflect how strongly you feel this emotion.",
            min_value=1,
            max_value=5,
            value=3,
            key="intensity"
        )

        intensity_html = f"""
        <div style="background-color:#F5E1E9; padding:10px 16px;
             border-radius:12px; text-align:center; color:#813F59;
             font-weight:600; font-family:'Plus Jakarta Sans', sans-serif;">
            {INTENSITY_LABELS.get(intensity, '💗 Moderate')}
        </div>
        """
        st.markdown(intensity_html, unsafe_allow_html=True)

    st.write("")

    # Card 3: Trigger identification
    with st.container(border=True):
        st.subheader("Is anything affecting your mood?")
        st.markdown(
            '<p class="section-intro">'
            'Choose the situation that best describes what may be affecting you.'
            '</p>',
            unsafe_allow_html=True
        )

        selected_trigger = st.radio(
            "Choose a possible trigger",
            options=TRIGGERS,
            format_func=lambda trigger: f"{TRIGGER_ICONS.get(trigger, '🌿')}  {trigger}",
            index=None,
            key="selected_trigger",
            label_visibility="collapsed"
        )

    st.write("")

    if st.button("Save my check-in 💗", use_container_width=True):
        if selected_emotion is None:
            st.warning("Choose an emotion before submitting.")
        elif selected_trigger is None:
            st.warning(
                "Choose a possible trigger, or select None "
                "if nothing listed is affecting your mood."
            )
        else:
            checkin_id = save_checkin(
                user_id=user_id,
                emotion=selected_emotion,
                intensity=intensity,
                trigger=selected_trigger
            )
            if checkin_id:
                st.session_state.reflection_checkin_id = checkin_id
                st.session_state.page = "reflection"
                st.rerun()
            else:
                st.error("Could not save your check-in. Please try again.")

    if st.button("💬 Chat with Omowunmi", use_container_width=True):
        _start_chat(reflection_mode=False)
        st.rerun()

    render_nav()
