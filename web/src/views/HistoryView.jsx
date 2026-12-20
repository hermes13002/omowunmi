import React, { useState, useEffect } from 'react';
import { Book2Icon as BookOpen } from '@solar-icons/react/linear/book-2';
import { PrinterMinimalisticIcon as Printer } from '@solar-icons/react/linear/printer-minimalistic';
import { CalendarIcon as Calendar } from '@solar-icons/react/linear/calendar';
import { HeartIcon as Heart } from '@solar-icons/react/linear/heart';
import { DangerTriangleIcon as AlertTriangle } from '@solar-icons/react/linear/danger-triangle';
import { ChatRoundLikeIcon as MessageCircleHeart } from '@solar-icons/react/linear/chat-round-like';
import { fetchCheckins, fetchFeedback } from '../api';

export default function HistoryView({ userId, onNavigate }) {
  const [activeTab, setActiveTab] = useState('diary'); // 'diary' | 'doctor_report'
  const [checkins, setCheckins] = useState([]);
  const [reflections, setReflections] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const [cList, rList] = await Promise.all([
          fetchCheckins(userId),
          fetchFeedback(userId)
        ]);
        setCheckins(cList || []);
        setReflections(rList || []);
      } catch (err) {
        console.error('Error loading history:', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [userId]);

  // Aggregate stats
  const totalEntries = checkins.length;
  const medicalAlertEntries = checkins.filter((c) =>
    ['Pain Crisis / Vaso-occlusive symptoms', 'Fetal movement changes', 'Medication side effects'].includes(c.trigger)
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="history-view">
      {/* Header & Tabs */}
      <div className="no-print" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px', marginBottom: '24px' }}>
        <div>
          <h2 className="section-title">My Emotional Diary & History</h2>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            Track your emotional weather over time or prepare a brief for your healthcare visits.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            className={`nav-pill ${activeTab === 'diary' ? 'active' : ''}`}
            onClick={() => setActiveTab('diary')}
          >
            <BookOpen size={16} /> Diary Feed
          </button>
          <button
            className={`nav-pill ${activeTab === 'doctor_report' ? 'active' : ''}`}
            onClick={() => setActiveTab('doctor_report')}
          >
            <Printer size={16} /> Doctor Visit Report
          </button>
        </div>
      </div>

      {/* Top Stats Overview Cards */}
      <div className="no-print" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        <div className="sanctuary-card" style={{ padding: '18px 20px' }}>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-whisper)', fontWeight: 600, letterSpacing: '0.03em' }}>Total Check-ins</span>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem', color: 'var(--primary)', fontWeight: 600, fontVariantNumeric: 'tabular-nums', marginTop: '4px' }}>{totalEntries}</div>
        </div>

        <div className="sanctuary-card" style={{ padding: '18px 20px' }}>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-whisper)', fontWeight: 600, letterSpacing: '0.03em' }}>Reflections Saved</span>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem', color: 'var(--accent-sage)', fontWeight: 600, fontVariantNumeric: 'tabular-nums', marginTop: '4px' }}>{reflections.length}</div>
        </div>

        <div className="sanctuary-card" style={{ padding: '18px 20px' }}>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-whisper)', fontWeight: 600, letterSpacing: '0.03em' }}>Clinical Triggers</span>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem', color: medicalAlertEntries.length > 0 ? 'var(--alert-text)' : 'var(--text-main)', fontWeight: 600, fontVariantNumeric: 'tabular-nums', marginTop: '4px' }}>
            {medicalAlertEntries.length}
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="sanctuary-card" style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: 'var(--text-whisper)' }}>Loading your diary entries...</p>
        </div>
      ) : checkins.length === 0 && reflections.length === 0 ? (
        <div className="sanctuary-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <Heart size={40} color="var(--accent-rose)" style={{ margin: '0 auto 12px' }} />
          <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--primary)', marginBottom: '8px' }}>Your Diary is Empty</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', maxWidth: '420px', margin: '0 auto 20px' }}>
            When you complete an emotional check-in or have a chat with Omowunmi, your reflections will appear here.
          </p>
          <button className="btn-primary" onClick={() => onNavigate('checkin')}>
            Begin Your First Check-in
          </button>
        </div>
      ) : (
        <>
          {/* TAB 1: DIARY FEED */}
          {activeTab === 'diary' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Check-ins Section */}
              <div>
                <h3 className="section-title" style={{ fontSize: '1.25rem', marginBottom: '12px' }}>
                  Emotional Check-in Records
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {checkins.map((entry) => (
                    <div key={entry.id} className="sanctuary-card" style={{ padding: '16px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--primary-soft)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <Heart size={18} />
                          </div>
                          <div>
                            <strong style={{ fontSize: '1.02rem', color: 'var(--primary)' }}>{entry.emotion}</strong>
                            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginLeft: '8px' }}>
                              Intensity {entry.intensity}/5
                            </span>
                          </div>
                        </div>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-whisper)' }}>
                          <Calendar size={13} style={{ verticalAlign: '-1px', marginRight: '4px' }} />
                          {entry.date}
                        </span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Trigger:</span>
                        <span className={`pill-badge ${['Pain Crisis / Vaso-occlusive symptoms', 'Fetal movement changes'].includes(entry.trigger) ? 'alert' : ''}`}>
                          {entry.trigger}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reflections Section */}
              {reflections.length > 0 && (
                <div>
                  <h3 className="section-title" style={{ fontSize: '1.25rem', marginBottom: '12px' }}>
                    Conversation Reflection Notes
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {reflections.map((r, idx) => (
                      <div key={idx} className="sanctuary-card" style={{ padding: '18px 20px', background: 'var(--bg-ivory-soft)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>
                            <MessageCircleHeart size={16} /> Companion Note
                          </div>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-whisper)' }}>{r.date}</span>
                        </div>
                        <p style={{ fontSize: '0.92rem', color: 'var(--text-main)', fontStyle: 'italic', marginBottom: '8px' }}>
                          "{r.summary}"
                        </p>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          <strong>Helped?</strong> {r.helped}
                          {r.emotion && (
                            <span style={{ marginLeft: '12px' }}>
                              Linked check-in: {r.emotion} ({r.intensity}/5)
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PRINTABLE DOCTOR VISIT REPORT */}
          {activeTab === 'doctor_report' && (
            <div className="doctor-report-container">
              <div className="no-print" style={{ marginBottom: '16px', display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn-primary" onClick={handlePrint}>
                  <Printer size={16} /> Print or Save as PDF
                </button>
              </div>

              <div className="sanctuary-card" style={{ background: '#FFFFFF', padding: '32px' }}>
                {/* Clinical Header */}
                <div style={{ borderBottom: '2px solid var(--primary)', paddingBottom: '16px', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--primary)', fontSize: '1.6rem', marginBottom: '4px' }}>
                        Maternal Wellness & Symptom Trend Report
                      </h2>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                        Sickle Cell Pregnancy Self-Reported Diary Summary · Omowunmi Platform
                      </p>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      <strong>Date Generated:</strong><br />
                      {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                  </div>
                </div>

                {/* Patient / Clinical Disclaimer */}
                <div style={{ background: '#F8F9FA', border: '1px solid #E9ECEF', borderRadius: '8px', padding: '12px 16px', marginBottom: '24px', fontSize: '0.82rem', color: '#495057', lineHeight: '1.5' }}>
                  <strong>Physician / Care Team Note:</strong> This document captures patient-reported emotional wellness, pain intensity ratings (scale 1 to 5), and self-identified triggers recorded during pregnancy with Sickle Cell Disease. It is prepared to assist prenatal and hematology consultations.
                </div>

                {/* Vaso-occlusive / Clinical Triggers Spotlight */}
                {medicalAlertEntries.length > 0 && (
                  <div style={{ marginBottom: '24px' }}>
                    <h4 style={{ color: 'var(--alert-text)', fontSize: '1rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <AlertTriangle size={18} /> Reported Clinical & Pain Triggers ({medicalAlertEntries.length})
                    </h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem', textAlign: 'left' }}>
                      <thead>
                        <tr style={{ borderBottom: '1.5px solid #DDD', color: 'var(--text-muted)' }}>
                          <th style={{ padding: '8px' }}>Date</th>
                          <th style={{ padding: '8px' }}>Reported Concern</th>
                          <th style={{ padding: '8px' }}>Emotion</th>
                          <th style={{ padding: '8px' }}>Intensity</th>
                        </tr>
                      </thead>
                      <tbody>
                        {medicalAlertEntries.map((m) => (
                          <tr key={m.id} style={{ borderBottom: '1px solid #EEE' }}>
                            <td style={{ padding: '8px', fontWeight: 600 }}>{m.date}</td>
                            <td style={{ padding: '8px', color: 'var(--alert-text)', fontWeight: 700 }}>{m.trigger}</td>
                            <td style={{ padding: '8px' }}>{m.emotion}</td>
                            <td style={{ padding: '8px' }}>{m.intensity}/5</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Complete History Table */}
                <h4 style={{ color: 'var(--primary)', fontSize: '1rem', marginBottom: '8px' }}>
                  Chronological Check-in Log
                </h4>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1.5px solid #DDD', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '8px' }}>Date</th>
                      <th style={{ padding: '8px' }}>Emotion</th>
                      <th style={{ padding: '8px' }}>Intensity (1-5)</th>
                      <th style={{ padding: '8px' }}>Identified Trigger</th>
                    </tr>
                  </thead>
                  <tbody>
                    {checkins.map((item) => (
                      <tr key={item.id} style={{ borderBottom: '1px solid #EEE' }}>
                        <td style={{ padding: '8px' }}>{item.date}</td>
                        <td style={{ padding: '8px', fontWeight: 600 }}>{item.emotion}</td>
                        <td style={{ padding: '8px' }}>{item.intensity} / 5</td>
                        <td style={{ padding: '8px' }}>{item.trigger}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Sign-off footer */}
                <div style={{ marginTop: '36px', borderTop: '1px solid #EEE', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-whisper)' }}>
                  <span>Omowunmi · Sickle Mom Maternal Wellness Sanctuary</span>
                  <span>End of Patient Summary</span>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
