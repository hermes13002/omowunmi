"""
Sickle Mom - Bottom Navigation Component.
"""

from __future__ import annotations

from typing import Optional
import streamlit as st


def render_nav(back_label: Optional[str] = None, back_page: Optional[str] = None) -> None:
    """Renders small pill buttons side-by-side at the bottom of a view."""
    st.write("")
    nav_columns = st.columns(3)
    slot = 0

    if back_label and back_page:
        with nav_columns[0]:
            if st.button(back_label, key="nav_back", use_container_width=True):
                st.session_state.page = back_page
                st.rerun()
        slot = 1

    with nav_columns[slot]:
        if st.button("⌂ Welcome", key="nav_home", use_container_width=True):
            st.session_state.page = "welcome"
            st.rerun()
