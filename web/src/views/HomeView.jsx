import { useState, useEffect } from 'react';
import { HeartIcon as Heart } from '@solar-icons/react/linear/heart';
import { StarsMinimalisticIcon as Sparkles } from '@solar-icons/react/linear/stars-minimalistic';
import { ChatRoundLikeIcon as MessageCircleHeart } from '@solar-icons/react/linear/chat-round-like';
import { Book2Icon as BookOpen } from '@solar-icons/react/linear/book-2';
import { ShieldWarningIcon as ShieldAlert } from '@solar-icons/react/linear/shield-warning';
import { ArrowRightIcon as ArrowRight } from '@solar-icons/react/linear/arrow-right';
import { Sun2Icon as Sun } from '@solar-icons/react/linear/sun-2';
import { MoonStarsIcon as Moon } from '@solar-icons/react/linear/moon-stars';
import { WaterdropIcon as Droplets } from '@solar-icons/react/linear/waterdrop';
import { fetchLatestCheckin } from '../api';

export default function HomeView({ userId, onNavigate, onOpenTriage }) {
  const [latestCheckin, setLatestCheckin] = useState(null);
  const [affirmationIdx, setAffirmationIdx] = useState(0);

  const affirmations = [
    "Your body is doing miraculous, hard work every single second. Honor your need to rest.",
    "Living with sickle cell while expecting takes immense bravery. Give yourself gentle grace today.",
    "You do not have to have everything figured out right now. One breath at a time.",
    "Your feelings are completely valid. It is okay to be tired, and it is okay to ask for help.",
    "You and your baby are a resilient team. Rest is productive care.",
  ];

  useEffect(() => {
    fetchLatestCheckin(userId).then((res) => {
      if (res) setLatestCheckin(res);
    });
  }, [userId]);

  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { text: "Good morning, Mama", icon: <Sun size={18} /> };
    if (hour < 18) return { text: "Good afternoon, Mama", icon: <Sun size={18} /> };
    return { text: "Good evening, Mama", icon: <Moon size={18} /> };
  };

  const greeting = getTimeGreeting();

  const nextAffirmation = () => {
    setAffirmationIdx((prev) => (prev + 1) % affirmations.length);
  };

  return (
    <div className="home-view">
      {/* Hero Presentation */}
      <section className="hero-sanctuary">
        <div className="hero-tag">
          {greeting.icon}
          <span>{greeting.text}</span>
        </div>
        <h2>Welcome to your sanctuary. I'm Omowunmi.</h2>
        <p>
          Carrying new life while managing sickle cell disease is a unique, deeply courageous journey.
          This is your private, quiet harbor to express how you feel, track subtle body signals,
          and find warmth without judgment.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => onNavigate('checkin')}>
            <Heart size={18} /> Begin Today's Check-in
          </button>
          <button className="btn-secondary" onClick={() => onNavigate('chat')}>
            <MessageCircleHeart size={18} /> Talk with Omowunmi
          </button>
        </div>
      </section>

      {/* Daily Affirmation Card */}
      <div className="sanctuary-card" style={{ marginBottom: '24px', background: 'linear-gradient(135deg, #FFFDFE 0%, #FAF0F4 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <div className="pill-badge">
            <Sparkles size={14} /> Daily Affirmation
          </div>
          <button
            onClick={nextAffirmation}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}
          >
            Read another ✨
          </button>
        </div>
        <blockquote style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1.18rem',
          color: 'var(--primary)',
          lineHeight: '1.6',
          fontStyle: 'italic',
          paddingLeft: '14px',
          borderLeft: '3px solid var(--accent-rose)'
        }}>
          "{affirmations[affirmationIdx]}"
        </blockquote>
      </div>

      {/* Latest Mood Banner */}
      {latestCheckin && (
        <div className="sanctuary-card interactive" style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-whisper)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>
              Your Most Recent Check-in ({latestCheckin.date})
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.6rem' }}>💗</span>
              <div>
                <strong style={{ fontSize: '1.1rem', color: 'var(--primary)' }}>{latestCheckin.emotion}</strong>
                <span style={{ margin: '0 8px', color: 'var(--border-subtle)' }}>•</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Intensity {latestCheckin.intensity}/5</span>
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

      {/* 3 Core Experience Pillars */}
      <h3 className="section-title" style={{ fontSize: '1.35rem', marginTop: '10px' }}>Your Wellness Harbor</h3>
      <p className="section-subtitle">Take whatever you need in this moment. There are no expectations.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        {/* Pillar 1 */}
        <div className="sanctuary-card interactive" onClick={() => onNavigate('checkin')} style={{ cursor: 'pointer' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--primary-soft)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
            <Heart size={22} />
          </div>
          <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--primary)', marginBottom: '6px' }}>
            Gentle Emotional Check-in
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            Tune in to your feelings, body intensity, and stressors in an unhurried, stepped check-in.
          </p>
        </div>

        {/* Pillar 2 */}
        <div className="sanctuary-card interactive" onClick={() => onNavigate('chat')} style={{ cursor: 'pointer' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--accent-lavender)', color: '#6A3785', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
            <MessageCircleHeart size={22} />
          </div>
          <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--primary)', marginBottom: '6px' }}>
            Companion Chat & Reflection
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            Share your heart with Omowunmi. Guided breathing, gentle listening, and supportive reflection.
          </p>
        </div>

        {/* Pillar 3 */}
        <div className="sanctuary-card interactive" onClick={() => onNavigate('history')} style={{ cursor: 'pointer' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--accent-sage-bg)', color: 'var(--accent-sage)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
            <BookOpen size={22} />
          </div>
          <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--primary)', marginBottom: '6px' }}>
            Diary & Doctor Visit Report
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            Review your emotional trends and export a clear, 1-click summary for your OB or Hematologist.
          </p>
        </div>
      </div>

      {/* Maternal SCD Quick Guidance Banner */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.75)',
        border: '1.5px dashed var(--accent-rose)',
        borderRadius: 'var(--radius-lg)',
        padding: '20px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '14px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#FFF0F5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
            <Droplets size={20} />
          </div>
          <div>
            <h5 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary)' }}>Gentle Hydration & Warmth Check</h5>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Staying warm and sipping warm fluids is foundational care during sickle pregnancy.</p>
          </div>
        </div>
        <button
          onClick={onOpenTriage}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--alert-text)',
            fontSize: '0.84rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <ShieldAlert size={16} /> Clinical Warning Signs
        </button>
      </div>
    </div>
  );
}
