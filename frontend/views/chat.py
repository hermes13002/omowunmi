"""
Sickle Mom - Screen 4: Companion Chat with Omowunmi View.
"""

from __future__ import annotations

import streamlit as st

from components.chat_bubble import chat_bubble
from components.hero import render_chat_hero
from components.medical_alert import render_crisis_note
from components.nav import render_nav
from database import get_checkin, save_reflection_feedback


def render_chat_view(user_id: str, background_uri: str) -> None:
    """Renders the conversational companion sanctuary with Omowunmi."""
    context = None
    checkin_id = st.session_state.get("chat_checkin_id")
    if checkin_id is not None:
        context = get_checkin(user_id, checkin_id)

    reflection_mode = st.session_state.get("reflection_mode", False)

    # Omowunmi Header Banner
    render_chat_hero(background_uri)

    # Contextual Opening message
    if context:
        opening = (
            f"You said you're feeling {context['emotion'].lower()} today, "
            f"a {context['intensity']} out of 5"
        )
        if context["trigger"] != "None":
            opening += f", and you mentioned {context['trigger'].lower()}"
        opening += ". Do you want to talk about it?"
    elif reflection_mode:
        opening = (
            "Hello, I'm Omowunmi. I'm here with you. Take your time. "
            "What's on your heart today?"
        )
    else:
        opening = (
            "Hello, I'm Omowunmi. I'm here with you. You can tap the "
            "little square below for a gentler, more reflective conversation."
        )

    bubbles = chat_bubble("assistant", opening)
    for message in st.session_state.get("chat_messages", []):
        bubbles += chat_bubble("user", message)

    with st.container(border=True):
        st.markdown(f'<div class="chat-window">{bubbles}</div>', unsafe_allow_html=True)

        st.caption(
            "Preview only: Omowunmi's replies are not connected yet, and "
            "messages here are not sent or saved."
        )

        toggle_column, status_column = st.columns([1, 5])

        with toggle_column:
            if st.button(
                "💗" if reflection_mode else "🌷",
                key="reflect_on" if reflection_mode else "reflect_off",
                help="Tap to turn the gentle reflection style on or off."
            ):
                st.session_state.reflection_mode = not reflection_mode
                st.rerun()

        with status_column:
            if reflection_mode:
                status_html = """
                <div class="reflect-status">
                    <div class="reflect-title">Reflect on my feelings<span class="reflect-pill">On</span></div>
                    <div class="reflect-sub">Gentle, curious, and unhurried. Tap the square to switch off.</div>
                </div>
                """
            else:
                status_html = """
                <div class="reflect-status">
                    <div class="reflect-title">Reflect on my feelings</div>
                    <div class="reflect-sub">Tap the square for a gentler, more reflective chat.</div>
                </div>
                """
            st.markdown(status_html, unsafe_allow_html=True)

        with st.form("reflection_message_form", clear_on_submit=True):
            draft = st.text_area(
                "Your message",
                placeholder="Share what's on your heart…" if reflection_mode else "Write a message…",
                height=90,
                label_visibility="collapsed"
            )
            add_message = st.form_submit_button("Send 💗", use_container_width=True)

        if add_message:
            if draft.strip():
                st.session_state.chat_messages.append(draft.strip())
                st.rerun()
            else:
                st.warning("Write a message before sending.")

    # Medical advisory note
    render_crisis_note()

    # Conversation Closing / Debrief Flow
    if st.session_state.get("chat_feedback_saved"):
        st.success("Your closing reflection and feedback are saved in history.")
        if st.button("📖 View my check-in history", use_container_width=True):
            st.session_state.page = "history"
            st.rerun()
    elif not st.session_state.get("show_closing"):
        if st.button("🌷 Finish this conversation", use_container_width=True):
            st.session_state.show_closing = True
            st.rerun()
    else:
        with st.container(border=True):
            st.subheader("A thought to carry with you")
            st.caption(
                "Since the AI conversation is not connected yet, write your "
                "own short closing note. Only this note and your feedback are saved."
            )

            with st.form("reflection_closing_form"):
                closing_summary = st.text_area(
                    "Your closing note",
                    placeholder="What would you like to remember from this moment?"
                )
                helped = st.radio(
                    "Did this conversation help?",
                    options=["Yes", "A little", "No", "Not sure"],
                    index=None,
                    horizontal=True
                )
                end_chat = st.form_submit_button("End and save", use_container_width=True)

            if end_chat:
                if helped is None:
                    st.warning("Please choose an answer about whether this helped.")
                elif not closing_summary.strip():
                    st.warning("Add a short closing note before ending.")
                else:
                    success = save_reflection_feedback(
                        user_id=user_id,
                        checkin_id=checkin_id,
                        helped=helped,
                        summary=closing_summary.strip()
                    )
                    if success:
                        st.session_state.chat_feedback_saved = True
                        st.rerun()
                    else:
                        st.error("Failed to save reflection note. Please try again.")

    render_nav("← Check-in", "checkin")
