"""
Sickle Mom - Clinical Safety & Medical Guardrail Components.
"""

from __future__ import annotations

import streamlit as st


def render_medical_warning(message: str = "Please contact your healthcare team about this medical concern. Sickle Mom cannot assess or treat medical symptoms.") -> None:
    """Renders a prominent yet compassionate medical advisory warning."""
    st.warning(f"⚠️ {message}")


def render_crisis_note() -> None:
    """Renders a soft cautionary note with triage guidance."""
    st.markdown(
        """
        <div class="soft-note">
            🩺 <strong>Medical Notice:</strong> Changes in fetal movement, a pain crisis,
            or medication side effects? Contact your healthcare team immediately.
            If you may hurt yourself or are in immediate danger, contact local emergency
            or crisis support.
        </div>
        """,
        unsafe_allow_html=True
    )
