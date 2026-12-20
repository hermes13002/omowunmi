"""
Sickle Mom - Chat Message Bubble Component.
"""

from __future__ import annotations

import html


def chat_bubble(role: str, text: str) -> str:
    """Renders a sanitized and styled chat message bubble."""
    safe_text = html.escape(text).replace("\n", "<br>")

    if role == "assistant":
        return (
            '<div class="msg-row">'
            '<div class="msg-avatar">💗</div>'
            f'<div class="bubble bubble-bot">{safe_text}</div>'
            '</div>'
        )

    return (
        '<div class="msg-row msg-user">'
        f'<div class="bubble bubble-user">{safe_text}</div>'
        '</div>'
    )
