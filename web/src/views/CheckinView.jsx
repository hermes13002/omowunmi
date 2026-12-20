import React, { useState, useEffect } from 'react';
import { ArrowLeftIcon as ArrowLeft } from '@solar-icons/react/linear/arrow-left';
import { ArrowRightIcon as ArrowRight } from '@solar-icons/react/linear/arrow-right';
import { DangerCircleIcon as AlertCircle } from '@solar-icons/react/linear/danger-circle';
import { ChatRoundLikeIcon as MessageCircleHeart } from '@solar-icons/react/linear/chat-round-like';
import { CheckCircleIcon as CheckCircle2 } from '@solar-icons/react/linear/check-circle';
import { RestartIcon as RotateCcw } from '@solar-icons/react/linear/restart';
import { fetchConfig, saveCheckin } from '../api';

export default function CheckinView({ userId, onNavigate, onOpenTriage }) {
  const [step, setStep] = useState(1);
  const [emotions, setEmotions] = useState([]);
  const [triggers, setTriggers] = useState([]);
  const [selectedEmotion, setSelectedEmotion] = useState(null);
  const [intensity, setIntensity] = useState(3);
  const [selectedTrigger, setSelectedTrigger] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedResult, setSavedResult] = useState(null);

  useEffect(() => {
    fetchConfig().then((cfg) => {
      if (cfg.emotions) setEmotions(cfg.emotions);
      if (cfg.triggers) setTriggers(cfg.triggers);
    });
  }, []);

  const intensityDescriptors = {
    1: { label: "Very Gentle", desc: "A soft, quiet whisper of emotion", color: "#FDE8EF", ringColor: "#F4B6CC" },
    2: { label: "Mild", desc: "Noticeable, but manageable right now", color: "#FBD2E1", ringColor: "#EAA6C1" },
    3: { label: "Moderate", desc: "Present and demanding your attention", color: "#F8B7CE", ringColor: "#D47A9A" },
    4: { label: "Strong", desc: "Heavy or pressing deeply into your day", color: "#C96D8F", ringColor: "#A95F7D" },
    5: { label: "Very Intense", desc: "Overpowering; your mind or body needs care right now", color: "#813F59", ringColor: "#672E45" },
  };

  const handleNextStep = () => {
    if (step === 1 && !selectedEmotion) return;
    if (step === 3 && !selectedTrigger) return;
    setStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async () => {
    if (!selectedEmotion || !selectedTrigger) return;
    setIsSubmitting(true);
    try {
      const res = await saveCheckin({
        userId,
        emotion: selectedEmotion.name,
        intensity,
        trigger: selectedTrigger.name,
      });
      setSavedResult(res);
      setStep(4);
    } catch (err) {
      console.error('Error saving check-in:', err);
      alert('Could not save check-in. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setSelectedEmotion(null);
    setIntensity(3);
    setSelectedTrigger(null);
    setSavedResult(null);
  };

  const currentDesc = intensityDescriptors[intensity];

  return (
    <div className="checkin-flow" style={{ maxWidth: '680px', margin: '0 auto' }}>
      {/* Step Tracker Header */}
      <div className="step-progress-wrapper">
        <div className="step-tracker">
          <span className="step-tracker-label">
            {step <= 3 ? `Step ${step} of 3 · Taking Your Time` : 'Your Reflection'}
          </span>
          <div className="step-dots">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`step-dot ${step === s ? 'active' : ''}`}
                style={{
                  background: step >= s ? 'var(--primary)' : 'rgba(129, 63, 89, 0.2)'
                }}
              />
            ))}
          </div>
        </div>
        <div className="step-progress-bar">
          <div
            className="step-progress-fill"
            style={{ width: `${Math.min(100, (step / 3) * 100)}%` }}
          />
        </div>
      </div>

      {/* STEP 1: Emotion Selection */}
      {step === 1 && (
        <div className="sanctuary-card">
          <h2 className="section-title">How is your heart feeling right now?</h2>
          <p className="section-subtitle">
            There are no right or wrong answers. Select the feeling that feels closest to your present state.
          </p>

          <div className="emotion-grid">
            {emotions.map((item) => {
              const isSelected = selectedEmotion?.name === item.name;
              return (
                <div
                  key={item.name}
                  className={`emotion-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedEmotion(item)}
                >
                  <span className="emotion-icon">{item.icon}</span>
                  <span className="emotion-name">{item.name}</span>
                  <span className="emotion-hint">{item.hint}</span>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
            <button
              className="btn-primary"
              disabled={!selectedEmotion}
              onClick={handleNextStep}
            >
              Continue to Intensity <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Intensity Aura Visualizer */}
      {step === 2 && (
        <div className="sanctuary-card">
          <h2 className="section-title">How intensely are you feeling this?</h2>
          <p className="section-subtitle">
            Notice where you feel this in your body. Slide the aura to reflect the strength of this emotion.
          </p>

          <div className="intensity-aura-container">
            {/* Pulsing Breathing Aura Ring */}
            <div
              className="aura-breathing-ring"
              style={{
                background: `radial-gradient(circle, ${currentDesc.color} 0%, rgba(244, 182, 204, 0.2) 70%)`,
                boxShadow: `0 0 32px ${currentDesc.ringColor}55`,
              }}
            >
              <div className="aura-inner-circle">
                <span className="aura-score">{intensity}</span>
                <span className="aura-score-label">out of 5</span>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '4px' }}>
                {currentDesc.label}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {currentDesc.desc}
              </p>
            </div>

            {/* Range Slider */}
            <div className="intensity-range-control">
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="intensity-slider"
                aria-label="Emotion intensity slider"
              />
              <div className="intensity-labels-row">
                <span>1 · Very Gentle</span>
                <span>3 · Moderate</span>
                <span>5 · Very Intense</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px' }}>
            <button className="btn-secondary" onClick={handlePrevStep}>
              <ArrowLeft size={16} /> Back
            </button>
            <button className="btn-primary" onClick={handleNextStep}>
              Continue to Triggers <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Triggers & Influencing Factors */}
      {step === 3 && (
        <div className="sanctuary-card">
          <h2 className="section-title">Is anything specific affecting you today?</h2>
          <p className="section-subtitle">
            Choose what best describes what might be weighing on your mind or body.
          </p>

          <div className="trigger-grid">
            {triggers.map((trig) => {
              const isSelected = selectedTrigger?.name === trig.name;
              return (
                <div
                  key={trig.name}
                  className={`trigger-card ${isSelected ? 'selected' : ''} ${trig.isMedical ? 'medical-concern' : ''}`}
                  onClick={() => setSelectedTrigger(trig)}
                >
                  <span style={{ fontSize: '1.3rem' }}>{trig.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-main)' }}>
                      {trig.name}
                    </div>
                    {trig.isMedical && (
                      <span style={{ fontSize: '0.72rem', color: 'var(--alert-text)', fontWeight: 700 }}>
                        Clinical Attention Notice
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px' }}>
            <button className="btn-secondary" onClick={handlePrevStep}>
              <ArrowLeft size={16} /> Back
            </button>
            <button
              className="btn-primary"
              disabled={!selectedTrigger || isSubmitting}
              onClick={handleSubmit}
            >
              {isSubmitting ? 'Saving...' : 'Save My Check-in 💗'}
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Summary & Next Sanctuary Actions */}
      {step === 4 && (
        <div className="sanctuary-card" style={{ textAlign: 'center', padding: '36px 24px' }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            background: 'var(--accent-sage-bg)', color: 'var(--accent-sage)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px'
          }}>
            <CheckCircle2 size={36} />
          </div>

          <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>
            Thank you for checking in, Mama.
          </h2>
          <p className="section-subtitle" style={{ maxWidth: '480px', margin: '0 auto 24px' }}>
            Acknowledging your feelings is an act of gentle self-care. Your entry has been securely saved to your diary.
          </p>

          {/* Entry Summary Card */}
          <div style={{
            background: 'var(--bg-sanctuary)',
            borderRadius: 'var(--radius-lg)',
            padding: '20px',
            maxWidth: '440px',
            margin: '0 auto 24px',
            textAlign: 'left',
            border: '1px solid var(--border-card)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <span style={{ fontSize: '2rem' }}>{selectedEmotion?.icon}</span>
              <div>
                <strong style={{ fontSize: '1.15rem', color: 'var(--primary)', display: 'block' }}>
                  {selectedEmotion?.name}
                </strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Intensity {intensity}/5 · {currentDesc.label}
                </span>
              </div>
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-subtle)', paddingTop: '10px' }}>
              <strong>Trigger identified:</strong> {selectedTrigger?.name}
            </div>
          </div>

          {/* Medical Triage Alert if applicable */}
          {savedResult?.is_medical_alert && (
            <div className="medical-alert-banner" style={{ textAlign: 'left', maxWidth: '440px', margin: '0 auto 24px' }}>
              <AlertCircle size={24} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Medical Attention Recommended</strong>
                <p>
                  You identified a physical or sickle symptom (<em>{selectedTrigger?.name}</em>).
                  Please connect with your hematology or maternal care team right away. Omowunmi provides emotional support, not medical triage.
                </p>
                <button
                  onClick={onOpenTriage}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--alert-text)',
                    fontWeight: 700,
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    marginTop: '6px',
                    padding: 0
                  }}
                >
                  Review Red Flag Symptoms →
                </button>
              </div>
            </div>
          )}

          {/* Next Steps Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '440px', margin: '0 auto' }}>
            <button
              className="btn-primary"
              onClick={() => onNavigate('chat', { checkinId: savedResult?.id })}
            >
              <MessageCircleHeart size={18} /> Talk through this with Omowunmi
            </button>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                className="btn-secondary"
                style={{ flex: 1 }}
                onClick={() => onNavigate('history')}
              >
                View My Diary
              </button>
              <button
                className="btn-secondary"
                style={{ flex: 1 }}
                onClick={handleReset}
              >
                <RotateCcw size={14} /> New Check-in
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
