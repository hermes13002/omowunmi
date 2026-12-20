"""
Backend Database Service Layer (SQLite).

Shared with frontend/sickle_mom.db to ensure data continuity across platforms.
WAL mode enabled with timeout to support concurrent reads and writes.
"""

from __future__ import annotations

import logging
import sqlite3
from contextlib import contextmanager
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, Generator, List, Optional

logger = logging.getLogger("omowunmi.backend.database")

# Point to the existing SQLite database in frontend directory if it exists, or local fallback
BASE_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BASE_DIR.parent
FRONTEND_DB = PROJECT_ROOT / "frontend" / "sickle_mom.db"
LOCAL_DB = BASE_DIR / "sickle_mom.db"

DB_PATH: Path = FRONTEND_DB if FRONTEND_DB.parent.exists() else LOCAL_DB


@contextmanager
def get_db_connection(db_path: Path = DB_PATH) -> Generator[sqlite3.Connection, None, None]:
    """Context manager providing safe SQLite connection with WAL mode."""
    conn = sqlite3.connect(db_path, timeout=10.0)
    conn.row_factory = sqlite3.Row
    try:
        conn.execute("PRAGMA journal_mode=WAL;")
        conn.execute("PRAGMA foreign_keys=ON;")
        yield conn
        conn.commit()
    except sqlite3.Error as exc:
        conn.rollback()
        logger.error("Transaction rollback: %s", exc)
        raise
    finally:
        conn.close()


def initialize_database(db_path: Path = DB_PATH) -> bool:
    """Initializes tables and indexes."""
    try:
        db_path.parent.mkdir(parents=True, exist_ok=True)
        with get_db_connection(db_path) as conn:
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

            conn.execute("CREATE INDEX IF NOT EXISTS idx_checkins_user_id ON checkins(user_id);")
            conn.execute("CREATE INDEX IF NOT EXISTS idx_reflection_user_id ON reflection_feedback(user_id);")

        logger.info("Database initialized at %s", db_path)
        return True
    except sqlite3.Error as err:
        logger.error("Failed to initialize database: %s", err)
        return False


def save_checkin(user_id: str, emotion: str, intensity: int, trigger: str) -> Optional[int]:
    """Saves a checkin entry and returns the ID."""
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
        logger.error("Error saving checkin: %s", err)
        return None


def get_checkins(user_id: str) -> List[Dict[str, Any]]:
    """Retrieves all checkins for a user, newest first."""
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
        logger.error("Error fetching checkins: %s", err)
        return []


def get_checkin(user_id: str, checkin_id: int) -> Optional[Dict[str, Any]]:
    """Retrieves a single checkin by ID."""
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
        logger.error("Error fetching checkin %s: %s", checkin_id, err)
        return None


def get_latest_checkin(user_id: str) -> Optional[Dict[str, Any]]:
    """Retrieves the most recent checkin for a user."""
    try:
        with get_db_connection(DB_PATH) as conn:
            row = conn.execute(
                """
                SELECT id, user_id, date, emotion, intensity, trigger
                FROM checkins
                WHERE user_id = ?
                ORDER BY id DESC
                LIMIT 1
                """,
                (user_id,)
            ).fetchone()
            return dict(row) if row else None
    except sqlite3.Error as err:
        logger.error("Error fetching latest checkin: %s", err)
        return None


def save_reflection_feedback(user_id: str, checkin_id: Optional[int], helped: str, summary: str) -> bool:
    """Saves conversation feedback."""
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
        logger.error("Error saving reflection feedback: %s", err)
        return False


def get_reflection_feedback(user_id: str) -> List[Dict[str, Any]]:
    """Retrieves reflection feedback joined with checkin metadata."""
    try:
        with get_db_connection(DB_PATH) as conn:
            rows = conn.execute(
                """
                SELECT
                    rf.id,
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
        logger.error("Error retrieving reflection feedback: %s", err)
        return []
