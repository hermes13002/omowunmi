"""
Sickle Mom - Hero Banner & Image Strip Components.
"""

from __future__ import annotations

import streamlit as st


def render_hero(title: str, subtitle: str, icon: str = "💗") -> None:
    """Renders a standard gradient hero banner with an icon."""
    hero_html = f"""
    <div class="hero">
        <div style="font-size:40px; margin-bottom: 6px;">{icon}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
    </div>
    """
    st.markdown(hero_html, unsafe_allow_html=True)


def render_image_hero(title: str, subtitle: str, background_uri: str) -> None:
    """Renders a hero banner with background artwork overlay and floating flowers."""
    bg_style = f"url(&quot;{background_uri}&quot;)" if background_uri else "none"
    hero_html = f"""
    <div class="hero hero-image" style="background-image:
        linear-gradient(rgba(169,95,125,0.62), rgba(169,95,125,0.62)),
        {bg_style};">
        <div class="hero-flower hf-left">🌸</div>
        <div class="hero-flower hf-right">🌼</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
    </div>
    """
    st.markdown(hero_html, unsafe_allow_html=True)


def render_chat_hero(background_uri: str) -> None:
    """Renders Omowunmi's companion hero header with animated avatar."""
    bg_style = f"url(&quot;{background_uri}&quot;)" if background_uri else "none"
    chat_hero_html = f"""
    <div class="chat-hero" style="background-image:
        linear-gradient(rgba(169,95,125,0.62), rgba(169,95,125,0.62)),
        {bg_style};">
        <div class="hero-flower hf-left">🌸</div>
        <div class="hero-flower hf-right">🌼</div>
        <div class="chat-avatar">💗</div>
        <h1>Omowunmi</h1>
        <p>Here with you. Share at your own pace, there is no right or wrong way.</p>
    </div>
    """
    st.markdown(chat_hero_html, unsafe_allow_html=True)


def render_image_strip(label: str, background_uri: str) -> None:
    """Renders a decorative floral strip with centered text pill."""
    bg_style = f"url(&quot;{background_uri}&quot;)" if background_uri else "none"
    strip_html = f"""
    <div class="image-strip" style="background-image:
        linear-gradient(rgba(237,147,177,0.55), rgba(237,147,177,0.55)),
        {bg_style};">
        <div class="strip-flower sf-left">🌸</div>
        <span class="strip-label">{label}</span>
        <div class="strip-flower sf-right">🌸</div>
    </div>
    """
    st.markdown(strip_html, unsafe_allow_html=True)
