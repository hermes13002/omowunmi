"""
Sickle Mom - Screen 1: Welcome & Landing View.
"""

from __future__ import annotations

import streamlit as st

from database import get_checkins


def render_welcome_view(user_id: str, background_uri: str) -> None:
    """Renders the full-bleed maternal sanctuary landing experience."""
    previous_checkins = get_checkins(user_id)

    # Style inline with base64 image or fallback
    bg_style = f"background-image: url(&quot;{background_uri}&quot;);" if background_uri else ""

    welcome_html = f"""
    <div class="welcome-scene" style="{bg_style}">
        <div class="welcome-flower flower-one">🌸</div>
        <div class="welcome-flower flower-two">🌷</div>
        <div class="welcome-flower flower-three">🌼</div>
        <div class="welcome-flower flower-four">🌺</div>
        <div class="welcome-plaque">
            <div class="welcome-logo">💗</div>
            <h1>Sickle Mom</h1>
            <h3>Welcome. I'm Omowunmi.</h3>
            <p>Pregnancy can bring many emotions, and living with sickle cell disease
            can make the journey feel even more complicated.</p>
            <p>This is a space where you can express how you feel, reflect on your
            emotions, and find encouragement without judgment.</p>
            <p>You don't have to have all the answers. We can take this one moment at a time.</p>
        </div>
        <div class="welcome-actions">
            <a href="?page=checkin">💗 Begin your check-in</a>
            <a href="?page=history">📖 My check-in history</a>
        </div>
    </div>
    """

    st.markdown(welcome_html, unsafe_allow_html=True)

    if previous_checkins:
        st.success(f"Welcome back. You have {len(previous_checkins)} saved check-in(s).")
