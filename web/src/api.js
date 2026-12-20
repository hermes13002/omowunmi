/**
 * Omowunmi API Client & Local Identity Manager
 * Uses /api/* when the FastAPI backend is reachable, with a clean localStorage
 * fallback so every workspace screen stays fully interactive in UI-only mode.
 */

const STORAGE_KEY_USER_ID = 'sickle_mom_user_id';
const STORAGE_KEY_CHECKINS = 'omowunmi_local_checkins';
const STORAGE_KEY_FEEDBACK = 'omowunmi_local_feedback';

const MEDICAL_TRIGGERS = new Set([
  'Pain Crisis / Vaso-occlusive symptoms',
  'Fetal movement changes',
  'Medication side effects',
]);

const RED_FLAG_KEYWORDS = [
  'crisis', 'vaso-occlusive', 'chest pain', 'severe pain', 'fever',
  'fetal movement', 'baby stopped moving', 'less movement', 'bleeding',
  'fluid leaking', 'water broke', "can't breathe", 'shortness of breath',
  'severe headache', 'blurred vision', 'swelling sudden',
];

const FALLBACK_CONFIG = {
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
    'Your body is doing demanding work every day. Rest is part of your care.',
    'Navigating sickle cell during pregnancy takes real steadiness. Give yourself grace today.',
    'You do not need to solve everything in one afternoon. Take the next hour as it comes.',
    'Feeling tired, frustrated, or worried does not undo your strength. It is okay to ask for help.',
  ],
};

function readLocalList(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors in preview mode
  }
}

export function getOrCreateUserId() {
  let userId = localStorage.getItem(STORAGE_KEY_USER_ID);
  if (!userId) {
    userId = 'user_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();
    localStorage.setItem(STORAGE_KEY_USER_ID, userId);
  }
  return userId;
}

const API_BASE = '/api';

async function tryFetchJson(url, options) {
  const res = await fetch(url, options);
  const contentType = res.headers.get('content-type') || '';
  if (!res.ok || !contentType.includes('application/json')) {
    throw new Error(`HTTP ${res.status}`);
  }
  return await res.json();
}

export async function fetchConfig() {
  try {
    return await tryFetchJson(`${API_BASE}/config`);
  } catch {
    return FALLBACK_CONFIG;
  }
}

export async function fetchCheckins(userId) {
  try {
    return await tryFetchJson(`${API_BASE}/checkins?user_id=${encodeURIComponent(userId)}`);
  } catch {
    return readLocalList(STORAGE_KEY_CHECKINS).filter((c) => c.user_id === userId);
  }
}

export async function fetchLatestCheckin(userId) {
  try {
    return await tryFetchJson(`${API_BASE}/checkins/latest?user_id=${encodeURIComponent(userId)}`);
  } catch {
    const list = readLocalList(STORAGE_KEY_CHECKINS).filter((c) => c.user_id === userId);
    return list.length > 0 ? list[0] : null;
  }
}

export async function saveCheckin({ userId, emotion, intensity, trigger }) {
  try {
    return await tryFetchJson(`${API_BASE}/checkins`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: userId,
        emotion,
        intensity,
        trigger,
      }),
    });
  } catch {
    const entry = {
      id: 'local_' + Date.now(),
      user_id: userId,
      emotion,
      intensity,
      trigger,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      is_medical_alert: MEDICAL_TRIGGERS.has(trigger),
    };
    const existing = readLocalList(STORAGE_KEY_CHECKINS);
    writeLocalList(STORAGE_KEY_CHECKINS, [entry, ...existing]);
    return entry;
  }
}

export async function sendChatMessage({ userId, message, reflectionMode, checkinId }) {
  try {
    return await tryFetchJson(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: userId,
        message,
        reflection_mode: reflectionMode,
        checkin_id: checkinId,
      }),
    });
  } catch {
    const lower = message.toLowerCase();
    const hitRedFlag = RED_FLAG_KEYWORDS.some((kw) => lower.includes(kw));
    const medicalAlert = hitRedFlag
      ? 'You mentioned symptoms that deserve prompt clinical attention. Please contact your obstetric triage unit or hematologist right away.'
      : null;

    const reply = hitRedFlag
      ? 'Thank you for telling me what your body is signaling. Because those symptoms can matter quickly in sickle cell pregnancy, please reach out to your OB triage unit or hematology team now. I can stay here while you get support.'
      : reflectionMode
        ? 'Take a slow breath with that thought. What feels like the kindest, smallest step you can give your body right now?'
        : 'I hear you. Carrying sickle cell through pregnancy takes real steadiness, especially on days that feel heavy. Would it help to turn this into a quick note for your next clinic visit?';

    return {
      reply,
      medical_alert: medicalAlert,
      prompt_chips: [
        'Guide me through a calming breath',
        'Help me list questions for my doctor',
        'My energy is really low today',
      ],
    };
  }
}

export async function fetchFeedback(userId) {
  try {
    return await tryFetchJson(`${API_BASE}/feedback?user_id=${encodeURIComponent(userId)}`);
  } catch {
    return readLocalList(STORAGE_KEY_FEEDBACK).filter((f) => f.user_id === userId);
  }
}

export async function saveFeedback({ userId, checkinId, helped, summary }) {
  try {
    return await tryFetchJson(`${API_BASE}/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: userId,
        checkin_id: checkinId,
        helped,
        summary,
      }),
    });
  } catch {
    const checkins = readLocalList(STORAGE_KEY_CHECKINS);
    const linked = checkins.find((c) => c.id === checkinId);
    const note = {
      id: 'fb_' + Date.now(),
      user_id: userId,
      checkin_id: checkinId,
      helped,
      summary,
      emotion: linked?.emotion || null,
      intensity: linked?.intensity || null,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    const existing = readLocalList(STORAGE_KEY_FEEDBACK);
    writeLocalList(STORAGE_KEY_FEEDBACK, [note, ...existing]);
    return note;
  }
}
