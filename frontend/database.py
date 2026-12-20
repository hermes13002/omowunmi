"""
Sickle Mom - Database Service Layer (SQLite).

Handles all database connections, schema setup, indexing, and CRUD
operations for user emotional check-ins and reflection feedback.
"""

from __future__ import annotations

import logging
import sqlite3
from contextlib import contextmanager
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, Generator, List, Optional

import streamlit as st

from config import DB_PATH

logger = logging.getLogger("sickle_mom.database")

# ==============================================================================
# 1. DOMAIN DATA MODELS
# ==============================================================================

@dataclass(frozen=True)
class CheckinRecord:
    """Represents a saved emotional check-in entry."""
    id: int
    user_id: str
    date: str
    emotion: str
    intensity: int
    trigger: str

    @classmethod
    def from_row(cls, row: sqlite3.Row) -> CheckinRecord:
        return cls(
            id=row["id"],
            user_id=row["user_id"],
            date=row["date"],
            emotion=row["emotion"],
            intensity=row["intensity"],
            trigger=row["trigger"],
        )


@dataclass(frozen=True)
class ReflectionFeedbackRecord:
    """Represents saved feedback from a companion conversation."""
    date: str
    helped: str
    summary: str
    emotion: Optional[str] = None
    intensity: Optional[int] = None
    trigger: Optional[str] = None

    @classmethod
    def from_row(cls, row: sqlite3.Row) -> ReflectionFeedbackRecord:
        keys = row.keys()
        return cls(
            date=row["date"],
            helped=row["helped"],
            summary=row["summary"],
            emotion=row["emotion"] if "emotion" in keys else None,
            intensity=row["intensity"] if "intensity" in keys else None,
            trigger=row["trigger"] if "trigger" in keys else None,
        )

# ==============================================================================
# 2. DATABASE CONNECTION & INITIALIZATION
# ==============================================================================

@contextmanager
def get_db_connection(db_path: Path = DB_PATH) -> Generator[sqlite3.Connection, None, None]:
    """
    Context manager providing safe SQLite connections with:
    - 10-second timeout to prevent locking
    - Row factory enabled for named dictionary-like column access
    - WAL (Write-Ahead Logging) mode for faster concurrent reads & writes
    - Foreign key constraints enabled
    """
    conn = sqlite3.connect(db_path, timeout=10.0)
    conn.row_factory = sqlite3.Row
    try:
        conn.execute("PRAGMA journal_mode=WAL;")
        conn.execute("PRAGMA foreign_keys=ON;")
        yield conn
        conn.commit()
    except sqlite3.Error as exc:
        conn.rollback()
        logger.error("Transaction rolled back due to database error: %s", exc)
        raise
    finally:
        conn.close()


@st.cache_resource(show_spinner=False)
def initialize_database(db_path: Path = DB_PATH) -> bool:
    """
    Creates necessary tables and query acceleration indexes.
    Cached with @st.cache_resource so it runs only once per server process.
    """
    try:
        with get_db_connection(db_path) as conn:
            # Table 1: Emotional check-ins
            conn.execute("""
                CREATE TABLE IF NOT EXISTS checkins (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id TEXT NOT NULL,
                    date TEXT NOT NULL,
                    emotion TEXT NOT NULL,
                    intensity INTEGER NOT NULL,
                    trigger TEXT NOT NULL
                )
            """)

            # Table 2: Companion reflection feedback
            conn.execute("""
                CREATE TABLE IF NOT EXISTS reflection_feedback (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id TEXT NOT NULL,
                    checkin_id INTEGER,
                    date TEXT NOT NULL,
                    helped TEXT NOT NULL,
                    summary TEXT NOT NULL,
                    FOREIGN KEY(checkin_id) REFERENCES checkins(id) ON DELETE SET NULL
                )
            """)

            # Performance query indexes
            conn.execute("CREATE INDEX IF NOT EXISTS idx_checkins_user_id ON checkins(user_id);")
            conn.execute("CREATE INDEX IF NOT EXISTS idx_reflection_user_id ON reflection_feedback(user_id);")

        logger.info("Database initialized successfully at %s", db_path)
        return True
    except sqlite3.Error as err:
        logger.error("Failed to initialize database: %s", err)
        return False

# ==============================================================================
# 3. CRUD REPOSITORY FUNCTIONS
# ==============================================================================

def save_checkin(user_id: str, emotion: str, intensity: int, trigger: str) -> Optional[int]:
    """
    Saves a new check-in to the database.
    Returns the newly generated record ID, or None if an error occurred.
    """
    date_str = datetime.now().strftime("%Y-%m-%d %H:%M")
    try:
        with get_db_connection(DB_PATH) as conn:
            cursor = conn.execute(
                """
                INSERT INTO checkins (user_id, date, emotion, intensity, trigger)
                VALUES (?, ?, ?, ?, ?)
                """,
                (user_id, date_str, emotion, intensity, trigger)
            )
            return cursor.lastrowid
    except sqlite3.Error as err:
        logger.error("Error saving checkin for user %s: %s", user_id, err)
        return None


def get_checkins(user_id: str) -> List[Dict[str, Any]]:
    """
    Retrieves all check-in entries for a given user, newest first.
    """
    try:
        with get_db_connection(DB_PATH) as conn:
            rows = conn.execute(
                """
                SELECT id, user_id, date, emotion, intensity, trigger
                FROM checkins
                WHERE user_id = ?
                ORDER BY id DESC
                """,
                (user_id,)
            ).fetchall()
            return [dict(row) for row in rows]
    except sqlite3.Error as err:
        logger.error("Error fetching checkins for user %s: %s", user_id, err)
        return []


def get_checkin(user_id: str, checkin_id: int) -> Optional[Dict[str, Any]]:
    """
    Retrieves a single check-in record by its unique ID for a specific user.
    """
    try:
        with get_db_connection(DB_PATH) as conn:
            row = conn.execute(
                """
                SELECT id, user_id, date, emotion, intensity, trigger
                FROM checkins
                WHERE user_id = ? AND id = ?
                """,
                (user_id, checkin_id)
            ).fetchone()
            return dict(row) if row else None
    except sqlite3.Error as err:
        logger.error("Error fetching checkin %s for user %s: %s", checkin_id, user_id, err)
        return None


def save_reflection_feedback(user_id: str, checkin_id: Optional[int], helped: str, summary: str) -> bool:
    """
    Saves user closing reflection note and helpfulness rating.
    """
    date_str = datetime.now().strftime("%Y-%m-%d %H:%M")
    try:
        with get_db_connection(DB_PATH) as conn:
            conn.execute(
                """
                INSERT INTO reflection_feedback (user_id, checkin_id, date, helped, summary)
                VALUES (?, ?, ?, ?, ?)
                """,
                (user_id, checkin_id, date_str, helped, summary)
            )
            return True
    except sqlite3.Error as err:
        logger.error("Error saving reflection feedback for user %s: %s", user_id, err)
        return False


def get_reflection_feedback(user_id: str) -> List[Dict[str, Any]]:
    """
    Retrieves all saved reflection notes for a user joined with the corresponding check-in.
    """
    try:
        with get_db_connection(DB_PATH) as conn:
            rows = conn.execute(
                """
                SELECT
                    rf.date,
                    rf.helped,
                    rf.summary,
                    c.emotion,
                    c.intensity,
                    c.trigger
                FROM reflection_feedback rf
                LEFT JOIN checkins c ON rf.checkin_id = c.id
                WHERE rf.user_id = ?
                ORDER BY rf.id DESC
                """,
                (user_id,)
            ).fetchall()
            return [dict(row) for row in rows]
    except sqlite3.Error as err:
        logger.error("Error retrieving reflection feedback for user %s: %s", user_id, err)
        return []
