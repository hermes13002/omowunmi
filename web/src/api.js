/**
 * Omowunmi API Client & Local Identity Manager
 */

const STORAGE_KEY_USER_ID = 'sickle_mom_user_id';

export function getOrCreateUserId() {
  let userId = localStorage.getItem(STORAGE_KEY_USER_ID);
  if (!userId) {
    // Generate UUID
    userId = 'user_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();
    localStorage.setItem(STORAGE_KEY_USER_ID, userId);
  }
  return userId;
}

const API_BASE = '/api';

export async function fetchConfig() {
  try {
    const res = await fetch(`${API_BASE}/config`);
    if (!res.ok) throw new Error('Failed to fetch config');
    return await res.json();
  } catch (err) {
    console.error('fetchConfig error:', err);
    // Return graceful fallbacks
    return {
      emotions: [
        { name: 'Overwhelmed', icon: '🌊', hint: 'A lot is washing over you' },
        { name: 'Fearful', icon: '🥺', hint: 'Feeling vulnerable or uncertain' },
        { name: 'Exhausted', icon: '😮‍💨', hint: 'Deep body and mind fatigue' },
        { name: 'Hopeful', icon: '🌷', hint: 'Seeing gentle light ahead' },
        { name: 'Anxious', icon: '🦋', hint: 'Fluttering nerves or racing thoughts' },
        { name: 'Calm', icon: '🌿', hint: 'Centered and breathing peacefully' },
        { name: 'Sad', icon: '🌧️', hint: 'Heavy heart that needs tenderness' },
        { name: 'Happy', icon: '☀️', hint: 'Warmth, gratitude, or relief' },
      ],
      triggers: [
        { name: 'None', icon: '🌿', isMedical: false },
        { name: 'Lack of sleep', icon: '🌙', isMedical: false },
        { name: 'Family conflict', icon: '🏠', isMedical: false },
        { name: 'Upcoming doctor appointment', icon: '🩺', isMedical: false },
        { name: 'Pain Crisis / Vaso-occlusive symptoms', icon: '💗', isMedical: true },
        { name: 'Fetal movement changes', icon: '🤰', isMedical: true },
        { name: 'Medication side effects', icon: '💊', isMedical: true },
        { name: 'Financial concerns', icon: '💰', isMedical: false },
      ],
      affirmations: [
        'Your body is doing miraculous, hard work every single second. Honor your need to rest.',
        'Living with sickle cell while pregnant takes immense bravery. Give yourself gentle grace today.',
        'You do not have to have everything figured out right now. One breath at a time.',
        'Your feelings are completely valid. It is okay to be tired, and it is okay to ask for help.',
      ],
    };
  }
}

export async function fetchCheckins(userId) {
  try {
    const res = await fetch(`${API_BASE}/checkins?user_id=${encodeURIComponent(userId)}`);
    if (!res.ok) throw new Error('Failed to fetch checkins');
    return await res.json();
  } catch (err) {
    console.error('fetchCheckins error:', err);
    return [];
  }
}

export async function fetchLatestCheckin(userId) {
  try {
    const res = await fetch(`${API_BASE}/checkins/latest?user_id=${encodeURIComponent(userId)}`);
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error('fetchLatestCheckin error:', err);
    return null;
  }
}

export async function saveCheckin({ userId, emotion, intensity, trigger }) {
  const res = await fetch(`${API_BASE}/checkins`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: userId,
      emotion,
      intensity,
      trigger,
    }),
  });
  if (!res.ok) throw new Error('Failed to save checkin');
  return await res.json();
}

export async function sendChatMessage({ userId, message, reflectionMode, checkinId }) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: userId,
      message,
      reflection_mode: reflectionMode,
      checkin_id: checkinId,
    }),
  });
  if (!res.ok) throw new Error('Failed to send chat message');
  return await res.json();
}

export async function fetchFeedback(userId) {
  try {
    const res = await fetch(`${API_BASE}/feedback?user_id=${encodeURIComponent(userId)}`);
    if (!res.ok) throw new Error('Failed to fetch feedback');
    return await res.json();
  } catch (err) {
    console.error('fetchFeedback error:', err);
    return [];
  }
}

export async function saveFeedback({ userId, checkinId, helped, summary }) {
  const res = await fetch(`${API_BASE}/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: userId,
      checkin_id: checkinId,
      helped,
      summary,
    }),
  });
  if (!res.ok) throw new Error('Failed to save feedback');
  return await res.json();
}
