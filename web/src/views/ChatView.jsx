import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpIcon as Send } from '@solar-icons/react/linear/arrow-up';
import { StarsMinimalisticIcon as Sparkles } from '@solar-icons/react/linear/stars-minimalistic';
import { DangerCircleIcon as AlertCircle } from '@solar-icons/react/linear/danger-circle';
import { HeartShineIcon as HeartHandshake } from '@solar-icons/react/linear/heart-shine';
import { CheckCircleIcon as CheckCircle2 } from '@solar-icons/react/linear/check-circle';
import { CloseCircleIcon as X } from '@solar-icons/react/linear/close-circle';
import { sendChatMessage, fetchCheckins, saveFeedback } from '../api';

export default function ChatView({ userId, checkinId, onOpenTriage, onNavigate }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [reflectionMode, setReflectionMode] = useState(false);
  const [promptChips, setPromptChips] = useState([]);
  const [activeCheckin, setActiveCheckin] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [medicalWarning, setMedicalWarning] = useState(null);

  // Closing / debrief modal state
  const [showClosingModal, setShowClosingModal] = useState(false);
  const [closingNote, setClosingNote] = useState('');
  const [helpedRating, setHelpedRating] = useState('Yes');
  const [feedbackSaved, setFeedbackSaved] = useState(false);

  const messagesAreaRef = useRef(null);

  const scrollToBottom = () => {
    const el = messagesAreaRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initial greeting setup
  useEffect(() => {
    async function initChat() {
      let checkinData = null;
      if (checkinId) {
        const list = await fetchCheckins(userId);
        checkinData = list.find((c) => c.id === checkinId);
      } else {
        const list = await fetchCheckins(userId);
        if (list.length > 0) checkinData = list[0];
      }
      setActiveCheckin(checkinData);

      let initialBotText = "Hello, I'm Omowunmi. I am right here with you. Take your time—there is no rush and no judgment.";
      if (checkinData) {
        initialBotText = `You shared earlier that you're feeling ${checkinData.emotion.toLowerCase()} (intensity ${checkinData.intensity}/5)`;
        if (checkinData.trigger && checkinData.trigger !== 'None') {
          initialBotText += `, and mentioned ${checkinData.trigger.toLowerCase()}`;
        }
        initialBotText += `. I'm holding space for you. How does your body feel right now?`;
      }

      setMessages([
        {
          id: 'msg_welcome',
          sender: 'assistant',
          text: initialBotText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);

      setPromptChips([
        "Guide me through a calming breath",
        "My joints are aching today",
        "Feeling anxious about delivery",
        "Just need some gentle words",
      ]);
    }

    initChat();
  }, [userId, checkinId]);

  const handleSend = async (textToSend) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isSending) return;

    const userMessage = {
      id: 'msg_' + Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsSending(true);

    try {
      const response = await sendChatMessage({
        userId,
        message: text,
        reflectionMode,
        checkinId: activeCheckin?.id,
      });

      if (response.medical_alert) {
        setMedicalWarning(response.medical_alert);
      }

      const botMessage = {
        id: 'msg_bot_' + Date.now(),
        sender: 'assistant',
        text: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMessage]);
      if (response.prompt_chips?.length) {
        setPromptChips(response.prompt_chips);
      }
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: 'msg_err_' + Date.now(),
          sender: 'assistant',
          text: "I'm having a brief hiccup reaching my inner library, but I'm still right here beside you. Take a deep breath with me.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSaveClosingFeedback = async () => {
    if (!closingNote.trim()) {
      alert('Please add a brief closing thought to carry with you.');
      return;
    }

    try {
      await saveFeedback({
        userId,
        checkinId: activeCheckin?.id,
        helped: helpedRating,
        summary: closingNote.trim(),
      });
      setFeedbackSaved(true);
      setTimeout(() => {
        setShowClosingModal(false);
        onNavigate('history');
      }, 1500);
    } catch (err) {
      console.error('Error saving closing note:', err);
      alert('Failed to save reflection. Please try again.');
    }
  };

  return (
    <div className="chat-shell">
      {/* Header */}
      <div className="chat-header">
        <div className="omowunmi-profile">
          <div className="omowunmi-avatar">
            <HeartHandshake size={20} />
          </div>
          <div className="omowunmi-meta">
            <h3>Omowunmi</h3>
            <p>Maternal Companion</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            className={`reflection-toggle-btn ${reflectionMode ? 'active' : ''}`}
            onClick={() => setReflectionMode(!reflectionMode)}
            title="Toggle a gentle, unhurried conversational cadence"
          >
            <Sparkles size={14} />
            <span>{reflectionMode ? 'Reflection On' : 'Reflection Mode'}</span>
          </button>

          <button
            className="btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.78rem' }}
            onClick={() => setShowClosingModal(true)}
          >
            <HeartHandshake size={14} /> Finish Chat
          </button>
        </div>
      </div>

      {/* Checkin Context Strip */}
      {activeCheckin && (
        <div style={{
          background: 'var(--bg-ivory-soft)',
          padding: '10px 20px',
          fontSize: '0.82rem',
          color: 'var(--primary-dark)',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          <span>
            Reflecting on your <strong>{activeCheckin.emotion}</strong> check-in ({activeCheckin.intensity}/5)
          </span>
          <span style={{ fontSize: '0.74rem', color: 'var(--text-whisper)' }}>
            Trigger: {activeCheckin.trigger}
          </span>
        </div>
      )}

      {/* Medical Alert Warning Banner if triggered */}
      {medicalWarning && (
        <div className="medical-alert-banner" style={{ margin: '12px 20px 0' }}>
          <AlertCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>Clinical Safety Priority Notice</strong>
            <p style={{ fontSize: '0.82rem' }}>{medicalWarning}</p>
            <button
              onClick={onOpenTriage}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--alert-text)',
                fontWeight: 700,
                textDecoration: 'underline',
                cursor: 'pointer',
                marginTop: '4px',
                padding: 0
              }}
            >
              View Clinical Red Flags & Emergency Hotlines →
            </button>
          </div>
        </div>
      )}

      {/* Message Area */}
      <div className="chat-messages-area" ref={messagesAreaRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={`chat-bubble-row ${msg.sender}`}>
            <div className="bubble-content">
              {msg.text}
              <span className="bubble-timestamp">{msg.timestamp}</span>
            </div>
          </div>
        ))}
        {isSending && (
          <div className="chat-bubble-row assistant">
            <div className="bubble-content" style={{ color: 'var(--text-whisper)', fontStyle: 'italic' }}>
              Omowunmi is replying...
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompt Chips */}
      {promptChips.length > 0 && (
        <div className="prompt-chips-tray">
          {promptChips.map((chip, idx) => (
            <button
              key={idx}
              className="chip-btn"
              onClick={() => handleSend(chip)}
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {/* Input Bar */}
      <div className="chat-input-bar">
        <textarea
          className="chat-textarea"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder={reflectionMode ? "What is your heart telling you right now?..." : "Share what's on your mind with Omowunmi..."}
          rows={1}
        />
        <button
          className="btn-send"
          disabled={!inputValue.trim() || isSending}
          onClick={() => handleSend()}
          aria-label="Send message"
        >
          <Send size={18} />
        </button>
      </div>

      {/* Conversation Closing & Reflection Modal */}
      {showClosingModal && (
        <div className="modal-overlay" onClick={() => setShowClosingModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>A Thought to Carry With You</h3>
              <button className="modal-close-btn" onClick={() => setShowClosingModal(false)}>
                <X size={20} />
              </button>
            </div>

            {feedbackSaved ? (
              <div style={{ textAlign: 'center', padding: '24px 0' }}>
                <CheckCircle2 size={42} color="var(--accent-sage)" style={{ margin: '0 auto 12px' }} />
                <h4 style={{ fontFamily: 'var(--font-serif)', color: 'var(--primary)', marginBottom: '8px' }}>
                  Reflection Saved to Your Diary
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Redirecting to your history view...
                </p>
              </div>
            ) : (
              <>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                  Before you step away, capture one small thought, realization, or affirmation
                  from this moment. This will be preserved in your personal diary.
                </p>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '6px' }}>
                    What would you like to remember from this conversation?
                  </label>
                  <textarea
                    style={{
                      width: '100%',
                      border: '1.5px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      padding: '12px',
                      fontSize: '0.9rem',
                      minHeight: '80px',
                      outline: 'none',
                      fontFamily: 'inherit'
                    }}
                    value={closingNote}
                    onChange={(e) => setClosingNote(e.target.value)}
                    placeholder="e.g., I gave myself permission to rest today. My body is resilient."
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '8px' }}>
                    Did this time with Omowunmi help?
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {['Yes', 'A little', 'No', 'Not sure'].map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setHelpedRating(option)}
                        className="btn-secondary"
                        style={{
                          padding: '6px 14px',
                          fontSize: '0.82rem',
                          background: helpedRating === option ? 'var(--primary)' : '#FFFFFF',
                          color: helpedRating === option ? '#FFFFFF' : 'var(--text-main)',
                          borderColor: helpedRating === option ? 'var(--primary)' : 'var(--border-subtle)',
                        }}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={handleSaveClosingFeedback}
                >
                  Save Reflection to Diary
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
