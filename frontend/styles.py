"""
Sickle Mom - Styles & Design System.

Contains Google Fonts imports, full-bleed layouts, frosted glassmorphism,
rose gradient buttons, ambient floating animations, and responsive styles.
"""

from __future__ import annotations

import base64
import logging
from pathlib import Path

import streamlit as st

from config import IMAGE_PATH

logger = logging.getLogger("sickle_mom.styles")

# ==============================================================================
# 1. ASSET LOADING HELPERS
# ==============================================================================

@st.cache_data(show_spinner=False)
def load_background_image_uri(image_path: Path = IMAGE_PATH) -> str:
    """Reads and base64-encodes the watercolor background image with safe fallback."""
    if image_path.exists():
        try:
            image_bytes = image_path.read_bytes()
            encoded = base64.b64encode(image_bytes).decode("utf-8")
            return f"data:image/jpeg;base64,{encoded}"
        except Exception as exc:
            logger.error("Failed to read image at %s: %s", image_path, exc)
    return ""

# ==============================================================================
# 2. CUSTOM CSS INJECTION
# ==============================================================================

def inject_custom_styles() -> None:
    """Injects comprehensive custom CSS for Sickle Mom's warm, supportive aesthetic."""
    st.markdown(
        """
        <style>
            @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

            /* Hide Streamlit Native Chrome for a Native App Feel */
            header[data-testid="stHeader"],
            #MainMenu,
            footer,
            .stAppDeployButton,
            [data-testid="stStatusWidget"] {
                display: none !important;
                visibility: hidden !important;
                height: 0 !important;
            }

            /* Global Application Styling */
            .stApp {
                background: linear-gradient(
                    180deg, #FDF4F7 0%, #FBF0F4 35%, #FBF5F6 70%, #FFF9FA 100%
                );
                font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                color: #55444C;
            }

            .block-container {
                padding-top: 2rem !important;
                padding-bottom: 3.5rem !important;
                max-width: 660px !important;
            }

            .block-container:has(.welcome-scene) {
                max-width: 100% !important;
                padding: 0 !important;
                margin: 0 !important;
            }

            /* Elegant Editorial Serif Headings */
            h1, h2, h3, .welcome-plaque h1, .hero h1, .chat-hero h1 {
                font-family: 'Fraunces', serif !important;
                color: #813F59 !important;
                font-weight: 700;
                letter-spacing: -0.015em;
            }

            .stApp p, .stApp label, .stApp span {
                color: #65545C;
                font-family: 'Plus Jakarta Sans', sans-serif;
            }

            /* Hero Card with Depth */
            .hero {
                background: linear-gradient(135deg, #813F59 0%, #A95F7D 100%);
                color: #FFFFFF;
                padding: 30px 24px;
                border-radius: 26px;
                text-align: center;
                margin-bottom: 22px;
                box-shadow: 0 12px 30px rgba(129, 63, 89, 0.18), 0 2px 6px rgba(0,0,0,0.04);
            }

            .hero h1 {
                color: #FFFFFF !important;
                margin-bottom: 8px;
                font-size: 28px;
            }

            .hero p {
                color: rgba(255, 255, 255, 0.94) !important;
                line-height: 1.7;
                font-size: 15px;
                margin-bottom: 0;
            }

            .section-intro {
                color: #6F6066;
                font-size: 14.5px;
                line-height: 1.65;
            }

            /* Check-in Banner with Image Overlay */
            .hero-image {
                position: relative;
                overflow: hidden;
                padding: 30px 22px;
                margin-bottom: 16px;
                background-size: cover;
                background-position: center;
                background-color: #A95F7D;
                border-radius: 26px;
                box-shadow: 0 10px 28px rgba(129, 63, 89, 0.16);
            }

            .hero-image h1 {
                font-size: 27px;
                margin: 0 0 6px;
                padding: 0;
            }

            .hero-image p {
                font-size: 14.5px;
                line-height: 1.6;
            }

            .hero-flower {
                position: absolute;
                font-size: 26px;
                pointer-events: none;
                animation: gentleFloat 4s ease-in-out infinite;
            }

            .hf-left {
                top: 12px;
                left: 16px;
            }

            .hf-right {
                bottom: 12px;
                right: 16px;
                animation-delay: 2s;
            }

            /* Ambient Motion Keyframes */
            @keyframes gentleFloat {
                0%, 100% {
                    transform: translateY(0px) rotate(0deg);
                }
                50% {
                    transform: translateY(-6px) rotate(4deg);
                }
            }

            /* Image Strip Divider */
            .image-strip {
                position: relative;
                overflow: hidden;
                height: 84px;
                border-radius: 22px;
                margin: 18px 0;
                background-size: cover;
                background-position: center 70%;
                background-color: #F8E8EE;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 6px 18px rgba(129, 63, 89, 0.08);
            }

            .image-strip span.strip-label {
                position: relative;
                z-index: 2;
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(12px);
                color: #813F59;
                font-family: 'Fraunces', serif;
                font-weight: 600;
                font-size: 14.5px;
                letter-spacing: 0.3px;
                padding: 8px 22px;
                border-radius: 30px;
                box-shadow: 0 4px 14px rgba(129, 63, 89, 0.14);
                border: 1px solid rgba(255, 255, 255, 0.8);
            }

            .strip-flower {
                position: absolute;
                font-size: 22px;
                z-index: 1;
                top: 50%;
                transform: translateY(-50%);
                animation: gentleFloat 4s ease-in-out infinite;
            }

            .sf-left { left: 18px; }
            .sf-right { right: 18px; animation-delay: 2s; }

            /* Chat Screen Hero */
            .chat-hero {
                position: relative;
                overflow: hidden;
                border-radius: 26px;
                padding: 26px 20px 24px;
                text-align: center;
                margin-bottom: 18px;
                background-size: cover;
                background-position: center;
                background-color: #A95F7D;
                box-shadow: 0 10px 26px rgba(129, 63, 89, 0.16);
            }

            @keyframes avatarBreathing {
                0%, 100% {
                    box-shadow: 0 6px 18px rgba(129, 63, 89, 0.18), 0 0 0 0 rgba(244, 182, 204, 0.6);
                    transform: scale(1);
                }
                50% {
                    box-shadow: 0 10px 24px rgba(129, 63, 89, 0.26), 0 0 0 8px rgba(244, 182, 204, 0);
                    transform: scale(1.02);
                }
            }

            .chat-avatar {
                position: relative;
                width: 72px;
                height: 72px;
                margin: 0 auto 12px;
                border-radius: 50%;
                background: #FFFFFF;
                border: 3.5px solid #F4B6CC;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 34px;
                animation: avatarBreathing 3.6s ease-in-out infinite;
            }

            .chat-hero h1 {
                color: #FFFFFF !important;
                font-size: 28px;
                margin: 0 0 4px;
                padding: 0;
            }

            .chat-hero p {
                color: rgba(255, 255, 255, 0.95) !important;
                font-size: 14.5px;
                line-height: 1.6;
                margin: 0;
            }

            /* Chat Conversation Window */
            .chat-window {
                background: transparent;
                padding: 8px 4px 4px;
                min-height: 180px;
                max-height: 440px;
                overflow-y: auto;
            }

            .msg-row {
                display: flex;
                align-items: flex-end;
                gap: 10px;
                margin-bottom: 16px;
            }

            .msg-user {
                justify-content: flex-end;
            }

            .msg-avatar {
                flex: 0 0 36px;
                width: 36px;
                height: 36px;
                border-radius: 50%;
                background: #F8E8EE;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 18px;
                box-shadow: 0 2px 6px rgba(129, 63, 89, 0.1);
            }

            .bubble {
                max-width: 80%;
                padding: 13px 18px;
                font-size: 15px;
                line-height: 1.65;
                word-wrap: break-word;
                box-shadow: 0 3px 10px rgba(129, 63, 89, 0.05);
            }

            .bubble-bot {
                background: #FFFFFF;
                color: #55444C;
                border: 1px solid #F0DDE4;
                border-radius: 20px 20px 20px 6px;
            }

            .bubble-user {
                background: linear-gradient(135deg, #813F59 0%, #A95F7D 100%);
                color: #FFFFFF;
                border-radius: 20px 20px 6px 20px;
                box-shadow: 0 4px 14px rgba(129, 63, 89, 0.18);
            }

            .soft-note {
                background: rgba(253, 243, 246, 0.85);
                backdrop-filter: blur(10px);
                border: 1px solid #F0DDE4;
                border-radius: 16px;
                padding: 12px 16px;
                font-size: 13.5px;
                line-height: 1.6;
                color: #6F6066;
                margin: 12px 0 16px;
            }

            div[data-testid="stTextArea"] textarea {
                background: #FFFFFF;
                border: 1.5px solid #EADDE2;
                border-radius: 16px;
                color: #55444C;
                font-size: 14.5px;
                transition: border-color 0.2s ease, box-shadow 0.2s ease;
            }

            div[data-testid="stTextArea"] textarea:focus {
                border-color: #A95F7D !important;
                box-shadow: 0 0 0 3px rgba(169, 95, 125, 0.18) !important;
            }

            div[data-testid="stForm"] {
                border: none !important;
                padding: 0 !important;
                background: transparent !important;
            }

            /* Reflection Toggle Button & Layout */
            div[data-testid="stHorizontalBlock"]:has(.st-key-nav_home),
            div[data-testid="stHorizontalBlock"]:has(.st-key-reflect_on),
            div[data-testid="stHorizontalBlock"]:has(.st-key-reflect_off) {
                flex-direction: row !important;
                flex-wrap: nowrap !important;
                align-items: center !important;
                gap: 12px !important;
            }

            div[data-testid="stHorizontalBlock"]:has(.st-key-nav_home) > div {
                flex: 1 1 0 !important;
                width: auto !important;
                min-width: 0 !important;
            }

            div[data-testid="stHorizontalBlock"]:has(.st-key-reflect_on) > div:first-child,
            div[data-testid="stHorizontalBlock"]:has(.st-key-reflect_off) > div:first-child {
                flex: 0 0 64px !important;
                width: 64px !important;
                min-width: 64px !important;
            }

            div[data-testid="stHorizontalBlock"]:has(.st-key-reflect_on) > div:last-child,
            div[data-testid="stHorizontalBlock"]:has(.st-key-reflect_off) > div:last-child {
                flex: 1 1 0 !important;
                width: auto !important;
                min-width: 0 !important;
            }

            .st-key-reflect_off div.stButton > button,
            .st-key-reflect_on div.stButton > button {
                width: 60px !important;
                min-width: 60px !important;
                height: 60px !important;
                min-height: 60px !important;
                padding: 0 !important;
                border-radius: 18px !important;
                transition: transform 0.2s ease, box-shadow 0.2s ease;
            }

            .st-key-reflect_off div.stButton > button:hover,
            .st-key-reflect_on div.stButton > button:hover {
                transform: scale(1.06);
            }

            .st-key-reflect_off div.stButton > button *,
            .st-key-reflect_on div.stButton > button * {
                font-size: 26px !important;
                line-height: 1 !important;
            }

            .st-key-reflect_off div.stButton > button {
                background: #FFF7FA !important;
                border: 1.5px dashed #E5B7CB !important;
                box-shadow: none !important;
            }

            .st-key-reflect_on div.stButton {
                position: relative;
                width: 60px;
            }

            .st-key-reflect_on div.stButton::after {
                content: "ON";
                position: absolute;
                top: -6px;
                right: -4px;
                background: #C77A9C;
                color: #FFFFFF;
                font-size: 10px;
                font-weight: 700;
                letter-spacing: 0.6px;
                padding: 2px 7px;
                border-radius: 10px;
                pointer-events: none;
                box-shadow: 0 2px 5px rgba(129, 63, 89, 0.2);
            }

            .st-key-reflect_on div.stButton > button {
                background: linear-gradient(135deg, #FBD9E6, #E8DAF7) !important;
                border: 1.5px solid #D9A9C6 !important;
                animation: reflectGlow 3s ease-in-out infinite;
            }

            @keyframes reflectGlow {
                0%, 100% {
                    box-shadow: 0 0 0 3px rgba(233, 213, 245, 0.55),
                                0 6px 14px rgba(169, 95, 125, 0.16);
                }
                50% {
                    box-shadow: 0 0 0 7px rgba(233, 213, 245, 0.25),
                                0 6px 14px rgba(169, 95, 125, 0.16);
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .st-key-reflect_on div.stButton > button {
                    animation: none;
                }
                .hero-flower, .strip-flower, .welcome-flower, .chat-avatar {
                    animation: none !important;
                }
            }

            .reflect-status {
                line-height: 1.45;
            }

            .reflect-title {
                font-size: 14.5px;
                font-weight: 700;
                color: #813F59;
            }

            .reflect-sub {
                font-size: 12.5px;
                color: #6F6066;
            }

            .reflect-pill {
                display: inline-block;
                background: #F3E6FA;
                color: #7A4A8F;
                font-size: 11px;
                font-weight: 700;
                padding: 2px 9px;
                border-radius: 20px;
                margin-left: 6px;
                vertical-align: 1px;
            }

            /* Navigation Pills */
            .st-key-nav_back div.stButton > button,
            .st-key-nav_home div.stButton > button {
                min-height: 40px !important;
                padding: 6px 16px !important;
                border-radius: 22px !important;
                background: #FFFFFF !important;
                border: 1.5px solid #E5B7CB !important;
                box-shadow: 0 2px 8px rgba(129, 63, 89, 0.05) !important;
            }

            .st-key-nav_back div.stButton > button *,
            .st-key-nav_home div.stButton > button * {
                font-size: 13.5px !important;
                font-weight: 600 !important;
                color: #813F59 !important;
            }

            .st-key-nav_back div.stButton > button:hover,
            .st-key-nav_home div.stButton > button:hover {
                background: #FBF0F4 !important;
                border-color: #C98AA5 !important;
                transform: translateY(-1px) !important;
                box-shadow: 0 4px 12px rgba(129, 63, 89, 0.1) !important;
            }

            /* Glassmorphic Elevated Content Cards */
            div[data-testid="stVerticalBlockBorderWrapper"] {
                background: rgba(255, 255, 255, 0.92) !important;
                backdrop-filter: blur(16px) !important;
                -webkit-backdrop-filter: blur(16px) !important;
                border: 1.5px solid rgba(240, 221, 228, 0.85) !important;
                border-radius: 22px !important;
                box-shadow: 0 8px 24px rgba(129, 63, 89, 0.06) !important;
                transition: box-shadow 0.25s ease, border-color 0.25s ease;
                padding: 16px 20px !important;
            }

            div[data-testid="stVerticalBlockBorderWrapper"]:hover {
                border-color: rgba(201, 138, 165, 0.6) !important;
                box-shadow: 0 12px 30px rgba(129, 63, 89, 0.09) !important;
            }

            /* Emotion and Trigger Option Tiles */
            div[data-testid="stRadio"] div[role="radiogroup"] {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 10px;
            }

            div[data-testid="stRadio"] div[role="radiogroup"] label {
                background-color: #FFFFFF;
                border: 1.5px solid #EADDE2;
                border-radius: 16px;
                padding: 12px 14px;
                min-height: 48px;
                align-items: center;
                box-shadow: 0 2px 6px rgba(129, 63, 89, 0.03);
                transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
                cursor: pointer;
            }

            div[data-testid="stRadio"] div[role="radiogroup"] label:hover {
                background-color: #FAF0F4;
                border-color: #C98AA5;
                transform: translateY(-1.5px);
                box-shadow: 0 6px 14px rgba(129, 63, 89, 0.08);
            }

            div[data-testid="stRadio"] div[role="radiogroup"] label:has(input:checked) {
                background: linear-gradient(135deg, #F8E8EE 0%, #F5E1E9 100%);
                border: 2px solid #813F59;
                box-shadow: 0 4px 14px rgba(129, 63, 89, 0.12);
                transform: translateY(-1px);
            }

            div[data-testid="stRadio"] div[role="radiogroup"] label p {
                color: #813F59 !important;
                font-weight: 600;
                font-size: 14.5px;
            }

            /* Sliders */
            div[data-testid="stSlider"] [data-baseweb="slider"] div[role="slider"] {
                background-color: #813F59 !important;
                border: 3px solid #FFFFFF !important;
                box-shadow: 0 3px 8px rgba(129, 63, 89, 0.35) !important;
            }

            div[data-testid="stSlider"] div[data-testid="stTickBar"] {
                background-color: #EAD3DD !important;
            }

            /* Luxurious Rose Gradient Action Buttons */
            div.stButton > button,
            div[data-testid="stFormSubmitButton"] > button {
                background: linear-gradient(135deg, #813F59 0%, #A95F7D 100%) !important;
                color: #FFFFFF !important;
                border: none !important;
                border-radius: 16px;
                min-height: 48px;
                font-size: 15px;
                font-weight: 700 !important;
                letter-spacing: 0.2px;
                box-shadow: 0 6px 18px rgba(129, 63, 89, 0.24);
                transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
            }

            div.stButton > button p,
            div.stButton > button span,
            div.stButton > button div,
            div[data-testid="stFormSubmitButton"] > button p {
                color: #FFFFFF !important;
                font-weight: 700 !important;
            }

            div.stButton > button:hover,
            div[data-testid="stFormSubmitButton"] > button:hover {
                background: linear-gradient(135deg, #71324B 0%, #9B5371 100%) !important;
                transform: translateY(-2px);
                box-shadow: 0 10px 24px rgba(129, 63, 89, 0.32);
            }

            div.stButton > button:active,
            div[data-testid="stFormSubmitButton"] > button:active {
                transform: translateY(0);
                box-shadow: 0 3px 8px rgba(129, 63, 89, 0.2);
            }

            /* Progress Bar with Theme Palette */
            div[data-testid="stProgress"] p {
                display: block !important;
                width: 100% !important;
                text-align: center !important;
                font-weight: 700 !important;
                color: #813F59 !important;
                margin-bottom: 10px !important;
                font-size: 14px;
            }

            div[data-testid="stProgress"] [role="progressbar"],
            div[data-testid="stProgress"] [data-testid="stProgressBar"] {
                background-color: #F8E8EE !important;
                border: 1px solid #F0DDE4 !important;
                border-radius: 12px !important;
                height: 10px !important;
                overflow: hidden !important;
            }

            div[data-testid="stProgress"] div[data-testid="stProgressBar"] > div,
            div[data-testid="stProgress"] [role="progressbar"] > div,
            div[data-testid="stProgress"] [data-baseweb="progress-bar"] > div > div,
            div[data-testid="stProgress"] [data-baseweb="progress-bar"] div,
            div[data-testid="stProgress"] > div > div > div > div {
                background: linear-gradient(90deg, #F4B6CC 0%, #A95F7D 50%, #813F59 100%) !important;
                background-color: #813F59 !important;
                border-radius: 12px !important;
            }

            hr {
                border-color: #EADDE2;
            }

            /* Welcome Page Hero Presentation */
            .stApp:has(.welcome-scene) {
                background: #FBF0F4;
            }

            .welcome-scene {
                position: relative;
                isolation: isolate;
                min-height: 100vh;
                width: 100%;
                box-sizing: border-box;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: flex-end;
                gap: 12px;
                padding: 40px 20px 32px;
                background-size: cover;
                background-position: center center;
                background-repeat: no-repeat;
                background-color: #F8E8EE;
                overflow: hidden;
            }

            .welcome-scene::before {
                content: "";
                position: absolute;
                inset: 0;
                z-index: 0;
                background: linear-gradient(
                    135deg,
                    rgba(75, 30, 48, 0.22),
                    rgba(255, 235, 243, 0.18)
                );
                pointer-events: none;
            }

            /* Frosted Glass Welcome Plaque */
            .welcome-plaque {
                position: relative;
                z-index: 2;
                width: 100%;
                max-width: 360px;
                box-sizing: border-box;
                padding: 20px 24px;
                background: rgba(255, 255, 255, 0.88) !important;
                backdrop-filter: blur(20px) !important;
                -webkit-backdrop-filter: blur(20px) !important;
                border: 1px solid rgba(255, 255, 255, 0.75) !important;
                border-radius: 26px !important;
                text-align: center;
                box-shadow: 0 20px 48px rgba(129, 63, 89, 0.16), 0 2px 6px rgba(0, 0, 0, 0.04) !important;
            }

            .welcome-actions {
                position: relative;
                z-index: 3;
                width: 100%;
                max-width: 360px;
                display: flex;
                flex-direction: column;
                gap: 10px;
            }

            .welcome-actions a {
                display: block;
                box-sizing: border-box;
                width: 100%;
                padding: 13px 18px;
                border-radius: 16px;
                background: linear-gradient(135deg, #813F59 0%, #A95F7D 100%) !important;
                color: #FFFFFF !important;
                text-align: center;
                text-decoration: none !important;
                font-size: 15px;
                font-weight: 700;
                letter-spacing: 0.2px;
                box-shadow: 0 8px 20px rgba(129, 63, 89, 0.26);
                transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
            }

            .welcome-actions a:hover {
                background: linear-gradient(135deg, #71324B 0%, #9B5371 100%) !important;
                transform: translateY(-2px);
                box-shadow: 0 12px 28px rgba(129, 63, 89, 0.36);
            }

            .welcome-flower {
                position: absolute;
                z-index: 1;
                font-size: 40px;
                filter: drop-shadow(0 4px 8px rgba(80, 30, 50, 0.18));
                pointer-events: none;
                animation: gentleFloat 5s ease-in-out infinite;
            }

            .flower-one { top: 7%; left: 7%; animation-delay: 0s; }
            .flower-two { top: 12%; right: 8%; animation-delay: 1.3s; }
            .flower-three { bottom: 9%; left: 8%; animation-delay: 2.6s; }
            .flower-four { bottom: 7%; right: 8%; animation-delay: 3.9s; }

            .welcome-logo {
                font-size: 28px;
                margin-bottom: 2px;
            }

            .welcome-plaque h1 {
                color: #813F59 !important;
                font-size: 28px;
                margin: 2px 0 4px;
                font-weight: 800;
            }

            .welcome-plaque h3 {
                color: #A95F7D !important;
                font-size: 15.5px;
                margin-bottom: 10px;
                font-weight: 600;
            }

            .welcome-plaque p {
                color: #65545C !important;
                font-size: 13.5px;
                line-height: 1.6;
                margin-bottom: 8px;
            }

            /* Responsive Adjustments */
            @media (max-width: 500px) {
                div[data-testid="stRadio"] div[role="radiogroup"] label {
                    padding: 10px 10px;
                }
                div[data-testid="stRadio"] div[role="radiogroup"] label p {
                    font-size: 13.5px;
                }
                .bubble {
                    max-width: 86%;
                    font-size: 14.5px;
                }
                .welcome-scene {
                    min-height: 100vh;
                    padding: 40px 16px 24px;
                    gap: 10px;
                }
                .welcome-plaque {
                    padding: 16px 18px;
                    max-width: 320px;
                }
                .welcome-actions {
                    max-width: 320px;
                }
                .welcome-plaque h1 {
                    font-size: 25px;
                }
                .welcome-plaque h3 {
                    font-size: 14px;
                }
                .welcome-plaque p {
                    font-size: 12.5px;
                }
                .welcome-flower {
                    font-size: 30px;
                }
            }
        </style>
        """,
        unsafe_allow_html=True
    )
