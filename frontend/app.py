"""
Sickle Mom - Main Application Entrypoint & Router.

An empathetic maternal wellness platform designed for expectant mothers living
with Sickle Cell Disease, featuring Omowunmi as a supportive companion.

Architecture:
    - config.py: Global constants, domain taxonomies, and paths.
    - database.py: SQLite repository layer with WAL mode and indexing.
    - styles.py: Google Fonts typography, glassmorphism, and custom animations.
    - components/: Reusable visual UI widgets (nav, chat bubbles, hero, alerts).
    - views/: Dedicated view screens (welcome, checkin, reflection, chat, history).
"""

from __future__ import annotations

import logging
import sys
import uuid
from pathlib import Path

# Ensure frontend directory is in Python path for resilient imports
FRONTEND_DIR = Path(__file__).resolve().parent
if str(FRONTEND_DIR) not in sys.path:
    sys.path.insert(0, str(FRONTEND_DIR))

import streamlit as st
from streamlit_cookies_controller import CookieController

from config import (
    COOKIE_CONTROLLER_KEY,
    COOKIE_MAX_AGE_SECONDS,
    COOKIE_USER_ID_KEY,
    IMAGE_PATH,
)
from database import initialize_database
from styles import inject_custom_styles, load_background_image_uri
from views import (
    render_chat_view,
    render_checkin_view,
    render_history_view,
    render_reflection_view,
    render_welcome_view,
)

# Configure logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(name)s: %(message)s")
logger = logging.getLogger("sickle_mom.main")

# ==============================================================================
# 1. APPLICATION SETUP & PAGE CONFIG
# ==============================================================================

st.set_page_config(
    page_title="Sickle Mom",
    page_icon="💗",
    layout="centered",
    initial_sidebar_state="collapsed",
)

# ==============================================================================
# 2. USER IDENTITY & PERSISTENCE
# ==============================================================================

def get_or_create_user_id(controller: CookieController) -> str:
    """Retrieves or initializes a persistent browser user ID via cookies and session state."""
    if "user_id" in st.session_state and st.session_state.user_id:
        return st.session_state.user_id

    cookie_user_id = controller.get(COOKIE_USER_ID_KEY)
    if cookie_user_id:
        st.session_state.user_id = cookie_user_id
        return cookie_user_id

    new_user_id = str(uuid.uuid4())
    st.session_state.user_id = new_user_id

    try:
        controller.set(
            COOKIE_USER_ID_KEY,
            new_user_id,
            {"maxAge": COOKIE_MAX_AGE_SECONDS, "path": "/"}
        )
    except Exception as exc:
        logger.warning("Could not set cookie immediately: %s", exc)

    return new_user_id

# ==============================================================================
# 3. MASTER ROUTER & DISPATCHER
# ==============================================================================

def main() -> None:
    """Main application lifecycle controller and view router."""
    # Initialize database tables and query indexes once
    initialize_database()

    # Retrieve user identity & load background artwork
    controller = CookieController(key=COOKIE_CONTROLLER_KEY)
    user_id = get_or_create_user_id(controller)
    background_uri = load_background_image_uri(IMAGE_PATH)

    # Inject application design system CSS & fonts
    inject_custom_styles()

    # Initialize or update page navigation state from URL query parameters
    if "page" not in st.session_state:
        st.session_state.page = "welcome"

    requested_page = st.query_params.get("page")
    if requested_page in ["checkin", "history"]:
        st.session_state.page = requested_page
        st.query_params.clear()

    # Route to active view
    current_page = st.session_state.page
    if current_page == "welcome":
        render_welcome_view(user_id, background_uri)
    elif current_page == "checkin":
        render_checkin_view(user_id, background_uri)
    elif current_page == "reflection":
        render_reflection_view(user_id)
    elif current_page == "chat":
        render_chat_view(user_id, background_uri)
    elif current_page == "history":
        render_history_view(user_id)
    else:
        logger.warning("Unrecognized page '%s', defaulting to welcome view.", current_page)
        st.session_state.page = "welcome"
        render_welcome_view(user_id, background_uri)

    # Application Footer & Disclaimer
    st.divider()
    st.caption(
        "Sickle Mom 💗 | Emotional support prototype, "
        "not a replacement for professional healthcare."
    )


if __name__ == "__main__":
    main()
