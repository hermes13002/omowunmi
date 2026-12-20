"""
Sickle Mom - Global Application Configuration & Domain Taxonomies.

Contains file paths, cookie identifiers, emotional categories,
medical triggers, and intensity scales.
"""

from __future__ import annotations

from pathlib import Path
from typing import Dict, List, Set

# ==============================================================================
# 1. FILE & DATABASE PATHS
# ==============================================================================

BASE_DIR: Path = Path(__file__).resolve().parent
DB_PATH: Path = BASE_DIR / "sickle_mom.db"
IMAGE_PATH: Path = BASE_DIR / "image_background.jpg"

# ==============================================================================
# 2. SESSION & COOKIE MANAGEMENT
# ==============================================================================

COOKIE_CONTROLLER_KEY: str = "sickle_mom_cookies"
COOKIE_USER_ID_KEY: str = "sickle_mom_user_id"
COOKIE_MAX_AGE_SECONDS: int = 60 * 60 * 24 * 365  # 1 year persistence

# ==============================================================================
# 3. DOMAIN TAXONOMIES: EMOTIONS & TRIGGERS
# ==============================================================================

EMOTIONS: List[str] = [
    "Overwhelmed",
    "Fearful",
    "Exhausted",
    "Hopeful",
    "Anxious",
    "Calm",
    "Sad",
    "Happy",
]

EMOTION_ICONS: Dict[str, str] = {
    "Overwhelmed": "🌊",
    "Fearful": "🥺",
    "Exhausted": "😮💨",
    "Hopeful": "🌷",
    "Anxious": "🦋",
    "Calm": "🌿",
    "Sad": "🌧️",
    "Happy": "☀️",
}

TRIGGERS: List[str] = [
    "Family conflict",
    "None",
    "Lack of sleep",
    "Fetal movement changes",
    "Upcoming doctor appointment",
    "Pain Crisis / Vaso-occlusive symptoms",
    "Medication side effects",
    "Financial concerns",
]

TRIGGER_ICONS: Dict[str, str] = {
    "Family conflict": "🏠",
    "None": "🌿",
    "Lack of sleep": "🌙",
    "Fetal movement changes": "🤰",
    "Upcoming doctor appointment": "🩺",
    "Pain Crisis / Vaso-occlusive symptoms": "💗",
    "Medication side effects": "💊",
    "Financial concerns": "💰",
}

INTENSITY_LABELS: Dict[int, str] = {
    1: "🌱 Very gentle",
    2: "🌷 Mild",
    3: "💗 Moderate",
    4: "🌊 Strong",
    5: "❤️🩹 Very intense",
}

MEDICAL_CONCERN_TRIGGERS: Set[str] = {
    "Fetal movement changes",
    "Pain Crisis / Vaso-occlusive symptoms",
    "Medication side effects",
}

# ==============================================================================
# 4. BRAND & PALETTE TOKENS (For reference & UI components)
# ==============================================================================

COLORS = {
    "primary": "#813F59",          # Warm velvet plum
    "primary_dark": "#672E45",     # Deep berry
    "primary_hover": "#71324B",
    "secondary": "#A95F7D",        # Muted rose
    "accent_pink": "#F4B6CC",      # Petal blush
    "card_bg": "#FFFFFF",
    "background_gradient": "linear-gradient(180deg, #FDF4F7 0%, #FBF0F4 35%, #FBF5F6 70%, #FFF9FA 100%)",
    "text_dark": "#55444C",
    "text_muted": "#65545C",
    "alert_warning_bg": "#FFF4E5",
    "alert_warning_border": "#FFD599",
}
