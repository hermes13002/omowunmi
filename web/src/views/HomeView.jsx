import { useState, useEffect } from 'react';
import { HeartIcon as Heart } from '@solar-icons/react/linear/heart';
import { RestartIcon as RefreshIcon } from '@solar-icons/react/linear/restart';
import { ChatRoundLikeIcon as MessageCircleHeart } from '@solar-icons/react/linear/chat-round-like';
import { ShieldWarningIcon as ShieldAlert } from '@solar-icons/react/linear/shield-warning';
import { ArrowRightIcon as ArrowRight } from '@solar-icons/react/linear/arrow-right';
import { Sun2Icon as Sun } from '@solar-icons/react/linear/sun-2';
import { MoonStarsIcon as Moon } from '@solar-icons/react/linear/moon-stars';
import { WaterdropIcon as Droplets } from '@solar-icons/react/linear/waterdrop';
import { HeartPulse2Icon as WatermarkHeart } from '@solar-icons/react/bold-duotone/heart-pulse-2';
import { ChatRoundLikeIcon as WatermarkChat } from '@solar-icons/react/bold-duotone/chat-round-like';
import { DocumentMedicineIcon as WatermarkReport } from '@solar-icons/react/bold-duotone/document-medicine';
import { fetchLatestCheckin } from '../api';

const AFFIRMATIONS = [
  "Your body is doing demanding work every day. Rest is part of your care.",
  "Navigating sickle cell during pregnancy takes real steadiness. Give yourself grace today.",
  "You do not need to solve everything in one afternoon. Take the next hour as it comes.",
  "Feeling tired, frustrated, or worried does not undo your strength. It is okay to ask for help.",
  "Keeping warm, hydrated, and heard matters just as much as checking off a list.",
];

export default function HomeView({ userId, onNavigate, onOpenTriage }) {
  const [latestCheckin, setLatestCheckin] = useState(null);
  const [affirmationIdx, setAffirmationIdx] = useState(0);

  useEffect(() => {
    fetchLatestCheckin(userId).then((res) => {
      if (res) setLatestCheckin(res);
    });
  }, [userId]);

  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { text: 'Good morning', icon: <Sun size={16} /> };
    if (hour < 18) return { text: 'Good afternoon', icon: <Sun size={16} /> };
    return { text: 'Good evening', icon: <Moon size={16} /> };
  };

  const greeting = getTimeGreeting();

  const nextAffirmation = () => {
    setAffirmationIdx((prev) => (prev + 1) % AFFIRMATIONS.length);
  };

  return (
    <div className="home-view">
      {/* Editorial Sanctuary Hero */}
      <section className="hero-sanctuary workspace-hero">
        <div className="hero-tag">
          {greeting.icon}
          <span>{greeting.text}</span>
        </div>
        <h2>Your quiet workspace for sickle cell pregnancy.</h2>
        <p>
          Log how today feels, talk through what is on your mind with Omowunmi, and keep clear
          notes ready for your OB or hematology visits.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => onNavigate('checkin')}>
            <Heart size={18} /> Begin Today&apos;s Check-in
          </button>
          <button className="btn-secondary" onClick={() => onNavigate('chat')}>
            <MessageCircleHeart size={18} /> Talk with Omowunmi
          </button>
        </div>
      </section>

      {/* Daily Note Card */}
      <div className="sanctuary-card workspace-note-card">
        <div className="workspace-note-header">
          <span className="workspace-note-label">Daily reminder</span>
          <button type="button" className="workspace-note-next" onClick={nextAffirmation}>
            <RefreshIcon size={14} />
            <span>Next note</span>
          </button>
        </div>
        <blockquote className="workspace-note-quote">
          &ldquo;{AFFIRMATIONS[affirmationIdx]}&rdquo;
        </blockquote>
      </div>

      {/* Latest Check-in Banner */}
      {latestCheckin && (
        <div className="sanctuary-card interactive workspace-latest-card">
          <div>
            <div className="workspace-latest-meta">
              Most recent check-in · {latestCheckin.date}
            </div>
            <div className="workspace-latest-row">
              <div className="workspace-latest-icon">
                <Heart size={18} />
              </div>
              <div>
                <strong style={{ fontSize: '1.05rem', color: 'var(--primary)' }}>
                  {latestCheckin.emotion}
                </strong>
                <span style={{ margin: '0 8px', color: 'var(--border-subtle)' }}>•</span>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Intensity {latestCheckin.intensity}/5
                </span>
                {latestCheckin.trigger !== 'None' && (
                  <span className="pill-badge" style={{ marginLeft: '10px' }}>
                    {latestCheckin.trigger}
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            className="btn-secondary"
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            onClick={() => onNavigate('chat', { checkinId: latestCheckin.id })}
          >
            Reflect with Omowunmi <ArrowRight size={14} />
          </button>
        </div>
      )}

      {/* 3 Core Workspace Cards with Watermark Solar Icons */}
      <h3 className="section-title" style={{ fontSize: '1.35rem', marginTop: '8px' }}>
        Inside your workspace
      </h3>
      <p className="section-subtitle">
        Choose what helps right now. Every entry stays private on your device.
      </p>

      <div className="workspace-pillars-grid">
        <button
          type="button"
          className="workspace-pillar-card"
          onClick={() => onNavigate('checkin')}
        >
          <div className="workspace-pillar-content">
            <h4>60-Second Check-in</h4>
            <p>
              Capture your emotional state, intensity level, and any physical or daily triggers.
            </p>
            <div className="landing-trust-divider" aria-hidden="true" />
            <span className="workspace-pillar-link">
              Start check-in <ArrowRight size={14} />
            </span>
          </div>
          <WatermarkHeart className="landing-trust-watermark" size={96} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="workspace-pillar-card"
          onClick={() => onNavigate('chat')}
        >
          <div className="workspace-pillar-content">
            <h4>Omowunmi Companion</h4>
            <p>
              Talk through anxiety, fatigue, or clinic prep, or switch on Reflection Mode for calm
              prompts.
            </p>
            <div className="landing-trust-divider" aria-hidden="true" />
            <span className="workspace-pillar-link">
              Open chat <ArrowRight size={14} />
            </span>
          </div>
          <WatermarkChat className="landing-trust-watermark" size={96} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="workspace-pillar-card"
          onClick={() => onNavigate('history')}
        >
          <div className="workspace-pillar-content">
            <h4>Diary &amp; Visit Report</h4>
            <p>
              Review past entries and print a clean summary for your OB/GYN or hematology team.
            </p>
            <div className="landing-trust-divider" aria-hidden="true" />
            <span className="workspace-pillar-link">
              Open diary <ArrowRight size={14} />
            </span>
          </div>
          <WatermarkReport className="landing-trust-watermark" size={96} aria-hidden="true" />
        </button>
      </div>

      {/* Hydration & Clinical Warning Strip */}
      <div className="workspace-care-strip">
        <div className="workspace-care-info">
          <div className="workspace-care-icon">
            <Droplets size={19} />
          </div>
          <div>
            <h5>Hydration and warmth check</h5>
            <p>
              Keeping warm and sipping fluids throughout the day helps lower common sickle cell
              triggers during pregnancy.
            </p>
          </div>
        </div>
        <button type="button" onClick={onOpenTriage} className="workspace-care-alert-btn">
          <ShieldAlert size={16} /> Clinical warning signs
        </button>
      </div>
    </div>
  );
}
