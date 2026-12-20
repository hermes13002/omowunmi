"""
Sickle Mom - Screen 5: History & Emotional Diary View.
"""

from __future__ import annotations

import streamlit as st

from config import EMOTION_ICONS
from components.hero import render_hero
from components.nav import render_nav
from database import get_checkins, get_reflection_feedback


def render_history_view(user_id: str) -> None:
    """Renders the historical log of emotional check-ins and reflection feedback."""
    render_hero(
        title="My check-in history",
        subtitle="Your previous check-ins, kept in one place.",
        icon="📖 💗",
    )

    records = get_checkins(user_id)
    reflection_records = get_reflection_feedback(user_id)

    if not records:
        st.info(
            "You haven't saved a check-in yet. "
            "Your entries will appear here after you submit one."
        )
    else:
        st.write(f"**Total saved check-ins:** {len(records)}")
        for record in records:
            with st.container(border=True):
                st.write(f'**{record["date"]}**')
                emotion_icon = EMOTION_ICONS.get(record["emotion"], "💗")
                st.write(f'{emotion_icon} **{record["emotion"]}**')
                st.write(f'Intensity: {record["intensity"]}/5')
                st.write(f'Possible trigger: {record["trigger"]}')

    st.subheader("Reflection history")
    if not reflection_records:
        st.caption("Your saved conversation feedback will appear here.")
    else:
        for record in reflection_records:
            with st.container(border=True):
                st.write(f'**{record["date"]}**')
                st.write(f'**Did it help?** {record["helped"]}')
                if record.get("emotion"):
                    st.caption(
                        f'Check-in: {record["emotion"]}, '
                        f'{record["intensity"]}/5 · {record["trigger"]}'
                    )
                st.write(f'**Your closing note:** {record["summary"]}')

    st.caption(
        "These records describe your reported feelings. "
        "They are not medical assessments."
    )

    if st.button("💗 Begin a new check-in", use_container_width=True):
        st.session_state.page = "checkin"
        st.rerun()

    render_nav()
