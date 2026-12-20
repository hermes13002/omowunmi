import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon as ArrowRight } from '@solar-icons/react/linear/arrow-right';
import { CheckCircleIcon as Check } from '@solar-icons/react/linear/check-circle';
import { DocumentMedicineIcon as FileText } from '@solar-icons/react/linear/document-medicine';
import { LockKeyholeMinimalisticIcon as Lock } from '@solar-icons/react/linear/lock-keyhole-minimalistic';
import { ChatRoundLikeIcon as MessageCircleHeart } from '@solar-icons/react/linear/chat-round-like';
import { PrinterMinimalisticIcon as Printer } from '@solar-icons/react/linear/printer-minimalistic';
import { ShieldWarningIcon as ShieldAlert } from '@solar-icons/react/linear/shield-warning';
import { StethoscopeIcon as Stethoscope } from '@solar-icons/react/linear/stethoscope';
import { HeartPulse2Icon as WatermarkHeart } from '@solar-icons/react/bold-duotone/heart-pulse-2';
import { ShieldWarningIcon as WatermarkShield } from '@solar-icons/react/bold-duotone/shield-warning';
import { DocumentMedicineIcon as WatermarkReport } from '@solar-icons/react/bold-duotone/document-medicine';
import OmowunmiLogo from '../components/OmowunmiLogo';

const PREVIEW_STATES = [
  {
    id: 'steady',
    label: 'Steady',
    intensity: '3 / 10',
    note: 'Slept well after hydrating before bed. Mild hip stiffness this morning, manageable with rest.',
    prompt: 'What helped your body feel most supported yesterday?',
  },
  {
    id: 'fatigued',
    label: 'Fatigued',
    intensity: '6 / 10',
    note: 'Low energy after lab work. Worried about a pain flare if the weather drops tonight.',
    prompt: 'Would you like to talk through what is weighing on you, or just keep this note for your doctor?',
  },
  {
    id: 'anxious',
    label: 'On Edge',
    intensity: '8 / 10',
    note: 'Feeling unheard after triage wait. Need to ask my hematologist about my pain plan next visit.',
    prompt: 'Let us write down the exact questions you want answered at your next appointment.',
  },
];

export default function LandingView({ onOpenTriage }) {
  const [previewIdx, setPreviewIdx] = useState(1);
  const activePreview = PREVIEW_STATES[previewIdx];

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="landing-page">
      {/* Sticky Editorial Header */}
      <header className="landing-header">
        <div className="landing-shell landing-header-inner">
          <Link to="/" className="brand-wrapper" style={{ textDecoration: 'none' }}>
            <OmowunmiLogo />
          </Link>

          <nav className="landing-nav-links" aria-label="Landing Navigation">
            <a href="#inside-the-app">Inside the App</a>
            <a href="#clinical-bridge">Visit Reports</a>
            <a href="#questions">Questions</a>
          </nav>

          <div className="landing-header-actions">
            <button
              type="button"
              className="triage-trigger-btn"
              onClick={onOpenTriage}
              aria-label="Open emergency medical warning and triage guide"
            >
              <ShieldAlert size={16} />
              <span>Crisis &amp; Triage</span>
            </button>
            <Link to="/sanctuary" className="landing-btn-primary">
              Enter Workspace
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="landing-hero">
          <div className="landing-shell landing-hero-grid">
            <div className="landing-hero-copy">
              <h2 className="landing-hero-title">
                Support built for sickle cell pregnancy, <em>week by week.</em>
              </h2>

              <p className="landing-hero-subtitle">
                Standard pregnancy trackers rarely account for pain crises, transfusion schedules,
                or the quiet fear of a flare. Omowunmi gives expectant mothers with Sickle Cell
                Disease a private place to log how they feel, talk things through, and walk into
                OB and hematology visits prepared.
              </p>

              <div className="landing-hero-ctas">
                <Link to="/checkin" className="landing-btn-primary">
                  Start a 60-Second Check-in <ArrowRight size={16} />
                </Link>
                <Link to="/sanctuary" className="landing-btn-secondary">
                  Open Workspace
                </Link>
              </div>

              <div className="landing-hero-reassurance">
                <span>
                  <Lock size={14} /> Private local diary with no public profile
                </span>
                <span>
                  <Stethoscope size={14} /> Built alongside OB and hematology care
                </span>
              </div>
            </div>

            <div className="landing-hero-media">
              <div className="landing-photo-frame">
                <img
                  src="/images/hero-mother.jpg"
                  alt="Expectant Black mother resting in morning sunlight in warm ivory linen"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Grounded Principles Strip */}
        <section className="landing-trust-strip reveal-section" data-reveal aria-label="Core Principles">
          <div className="landing-shell landing-trust-grid">
            <div className="landing-trust-item">
              <div className="landing-trust-content">
                <h3>Built around SCD reality</h3>
                <p>
                  Made for days with fatigue, hydration goals, pain worries, and hospital waits,
                  without forced positivity.
                </p>
                <div className="landing-trust-divider" aria-hidden="true" />
                <span className="landing-trust-footnote">Daily SCD Care</span>
              </div>
              <WatermarkHeart className="landing-trust-watermark" size={96} aria-hidden="true" />
            </div>

            <div className="landing-trust-item">
              <div className="landing-trust-content">
                <h3>Clear clinical boundaries</h3>
                <p>
                  Emotional support and reflection only. Omowunmi never diagnoses or replaces your
                  obstetrician or hematologist.
                </p>
                <div className="landing-trust-divider" aria-hidden="true" />
                <span className="landing-trust-footnote">Companion, Not Diagnosis</span>
              </div>
              <WatermarkShield className="landing-trust-watermark" size={96} aria-hidden="true" />
            </div>

            <div className="landing-trust-item">
              <div className="landing-trust-content">
                <h3>Ready for your next visit</h3>
                <p>
                  Turns scattered daily check-ins into a single printable summary for your care team.
                </p>
                <div className="landing-trust-divider" aria-hidden="true" />
                <span className="landing-trust-footnote">Clinic-Ready Notes</span>
              </div>
              <WatermarkReport className="landing-trust-watermark" size={96} aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* Interactive Product Preview + Editorial Story */}
        <section id="inside-the-app" className="landing-section reveal-section" data-reveal>
          <div className="landing-shell">
            <div className="landing-split">
              <div>
                <div className="landing-section-head" style={{ marginBottom: '24px' }}>
                  <h2 className="landing-section-title">
                    Log how today actually feels, then see how Omowunmi responds.
                  </h2>
                  <p className="landing-section-lead">
                    Tap a state below to preview how a 60-second check-in feeds directly into your
                    reflection space and appointment notes.
                  </p>
                </div>

                <div className="landing-product-preview">
                  <div className="landing-preview-tabs" role="tablist" aria-label="Check-in state preview">
                    {PREVIEW_STATES.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={previewIdx === idx}
                        className={`landing-preview-tab ${previewIdx === idx ? 'active' : ''}`}
                        onClick={() => setPreviewIdx(idx)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <div key={activePreview.id} className="landing-preview-body landing-preview-swap">
                    <div className="landing-preview-meta">
                      <span>Emotional Check-in</span>
                      <strong>Intensity {activePreview.intensity}</strong>
                    </div>
                    <p className="landing-preview-note">&ldquo;{activePreview.note}&rdquo;</p>
                    <div className="landing-preview-reply">
                      <MessageCircleHeart size={16} />
                      <div>
                        <span>Omowunmi Reflection</span>
                        <p>{activePreview.prompt}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <Link to="/checkin" className="landing-btn-primary">
                    Try the full check-in
                  </Link>
                  <Link to="/chat" className="landing-btn-secondary">
                    Open Omowunmi Chat
                  </Link>
                </div>
              </div>

              <div className="landing-split-media">
                <img
                  src="/images/sanctuary-journal.jpg"
                  alt="Expectant Black mother journaling at a wooden table in morning light"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Clinical Bridge: Real Doctor Visit Report Preview + Clinic Photo */}
        <section id="clinical-bridge" className="landing-section landing-section-alt reveal-section" data-reveal>
          <div className="landing-shell">
            <div className="landing-split landing-split-reverse">
              <div className="landing-split-body">
                <h3>Walk into your clinic visit with your story already organized.</h3>
                <p>
                  When you are exhausted in an exam room, it is hard to recall how the past three
                  weeks felt. Your Emotional Diary compiles your check-ins into a clean,
                  ink-friendly Doctor Visit Report you can print or bring on your phone.
                </p>

                <div className="landing-report-mock" aria-label="Sample Doctor Visit Report">
                  <div className="landing-report-header">
                    <div>
                      <FileText size={16} />
                      <strong>Doctor Visit Summary</strong>
                    </div>
                    <span>Printable PDF / Print</span>
                  </div>
                  <ul>
                    <li>
                      <Check size={15} />
                      <span>14-day emotional and intensity trend</span>
                    </li>
                    <li>
                      <Check size={15} />
                      <span>Recurring triggers: fatigue, cold weather, clinic anxiety</span>
                    </li>
                    <li>
                      <Check size={15} />
                      <span>Questions flagged for hematology and OB review</span>
                    </li>
                  </ul>
                </div>

                <div style={{ marginTop: '22px' }}>
                  <Link to="/diary" className="landing-btn-secondary">
                    <Printer size={16} /> View Diary &amp; Report
                  </Link>
                </div>
              </div>

              <div className="landing-split-media">
                <img
                  src="/images/doctor-visit.jpg"
                  alt="Female physician speaking attentively with an expectant Black mother in a bright clinic office"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Straightforward FAQ */}
        <section id="questions" className="landing-section reveal-section" data-reveal>
          <div className="landing-shell">
            <div className="landing-section-head">
              <h2 className="landing-section-title">Common questions before you start</h2>
            </div>

            <div className="landing-faq-list">
              <article className="landing-faq-item">
                <h3>Is Omowunmi medical advice or a replacement for my doctor?</h3>
                <p>
                  No. Omowunmi is an emotional support and reflection tool. It does not diagnose
                  symptoms or replace your obstetrician, midwife, or hematologist.
                </p>
              </article>

              <article className="landing-faq-item">
                <h3>What should I do if I have red-flag symptoms?</h3>
                <p>
                  Open <strong>Crisis &amp; Triage</strong> in the header at any time for warning
                  signs such as chest pain, fever, severe headache, shortness of breath, or reduced
                  fetal movement, and contact emergency care immediately.
                </p>
              </article>

              <article className="landing-faq-item">
                <h3>How is my privacy handled?</h3>
                <p>
                  Your workspace uses a private local identifier on your device. There are no public
                  profiles, social feeds, or shared notifications.
                </p>
              </article>

              <article className="landing-faq-item">
                <h3>Do I need to create an account?</h3>
                <p>
                  No. You can open the workspace and complete your first check-in right away without
                  an account wall.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Closing CTA Band */}
        <section className="landing-section reveal-section" data-reveal style={{ paddingTop: 0 }}>
          <div className="landing-shell">
            <div className="landing-cta-band">
              <div>
                <h2>Start your first check-in in under a minute.</h2>
                <p>
                  Step into the workspace to log how today feels, reflect with Omowunmi, or review
                  your visit diary.
                </p>
              </div>
              <Link to="/sanctuary" className="landing-btn-ivory">
                Enter Workspace <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <p>
          Sickle Mom · Omowunmi Maternal Wellness Sanctuary. Emotional support for sickle cell
          pregnancy, built to stand beside professional clinical care.
        </p>
      </footer>
    </div>
  );
}
