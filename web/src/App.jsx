import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation, Link } from 'react-router-dom';
import { HeartIcon as Heart } from '@solar-icons/react/linear/heart';
import { ChatRoundLikeIcon as MessageCircleHeart } from '@solar-icons/react/linear/chat-round-like';
import { Book2Icon as BookOpen } from '@solar-icons/react/linear/book-2';
import { ShieldWarningIcon as ShieldAlert } from '@solar-icons/react/linear/shield-warning';
import { HomeSmileAngleIcon as HomeIcon } from '@solar-icons/react/linear/home-smile-angle';
import { getOrCreateUserId } from './api';
import LandingView from './views/LandingView';
import HomeView from './views/HomeView';
import CheckinView from './views/CheckinView';
import ChatView from './views/ChatView';
import HistoryView from './views/HistoryView';
import TriageModal from './components/TriageModal';
import OmowunmiLogo from './components/OmowunmiLogo';

const VIEW_TO_PATH = {
  home: '/sanctuary',
  checkin: '/checkin',
  chat: '/chat',
  history: '/diary',
};

function WorkspaceLayout({ userId, activeCheckinId, onNavigate, onOpenTriage }) {
  const location = useLocation();
  const path = location.pathname;

  return (
    <div className="app-container">
      {/* Top Header */}
      <header className="app-header">
        <div className="header-inner">
          <Link to="/" className="brand-wrapper" style={{ textDecoration: 'none' }}>
            <OmowunmiLogo />
          </Link>

          {/* Desktop Navigation Pill Bar */}
          <nav className="desktop-nav" aria-label="Desktop Primary Navigation">
            <button
              className={`nav-pill ${path === '/sanctuary' ? 'active' : ''}`}
              onClick={() => onNavigate('home')}
            >
              <HomeIcon size={16} /> Sanctuary
            </button>
            <button
              className={`nav-pill ${path === '/checkin' ? 'active' : ''}`}
              onClick={() => onNavigate('checkin')}
            >
              <Heart size={16} /> Check-in
            </button>
            <button
              className={`nav-pill ${path === '/chat' ? 'active' : ''}`}
              onClick={() => onNavigate('chat')}
            >
              <MessageCircleHeart size={16} /> Omowunmi Chat
            </button>
            <button
              className={`nav-pill ${path === '/diary' ? 'active' : ''}`}
              onClick={() => onNavigate('history')}
            >
              <BookOpen size={16} /> Diary &amp; Report
            </button>
          </nav>

          {/* Triage / Crisis Quick Action */}
          <button
            className="triage-trigger-btn"
            onClick={onOpenTriage}
            aria-label="Open emergency medical warning and triage guide"
          >
            <ShieldAlert size={16} />
            <span>Crisis &amp; Triage</span>
          </button>
        </div>
      </header>

      {/* Main Viewport */}
      <main className="main-content">
        <Routes>
          <Route
            path="/sanctuary"
            element={
              <HomeView
                userId={userId}
                onNavigate={onNavigate}
                onOpenTriage={onOpenTriage}
              />
            }
          />
          <Route
            path="/checkin"
            element={
              <CheckinView
                userId={userId}
                onNavigate={onNavigate}
                onOpenTriage={onOpenTriage}
              />
            }
          />
          <Route
            path="/chat"
            element={
              <ChatView
                userId={userId}
                checkinId={activeCheckinId}
                onNavigate={onNavigate}
                onOpenTriage={onOpenTriage}
              />
            }
          />
          <Route
            path="/diary"
            element={
              <HistoryView
                userId={userId}
                onNavigate={onNavigate}
              />
            }
          />
        </Routes>
      </main>

      {/* Mobile Floating Bottom Navigation Dock */}
      <nav className="mobile-nav-bar" aria-label="Mobile Bottom Navigation">
        <button
          className={`mobile-nav-item ${path === '/sanctuary' ? 'active' : ''}`}
          onClick={() => onNavigate('home')}
        >
          <HomeIcon size={20} />
          <span>Home</span>
        </button>
        <button
          className={`mobile-nav-item ${path === '/checkin' ? 'active' : ''}`}
          onClick={() => onNavigate('checkin')}
        >
          <Heart size={20} />
          <span>Check-in</span>
        </button>
        <button
          className={`mobile-nav-item ${path === '/chat' ? 'active' : ''}`}
          onClick={() => onNavigate('chat')}
        >
          <MessageCircleHeart size={20} />
          <span>Omowunmi</span>
        </button>
        <button
          className={`mobile-nav-item ${path === '/diary' ? 'active' : ''}`}
          onClick={() => onNavigate('history')}
        >
          <BookOpen size={20} />
          <span>Diary</span>
        </button>
      </nav>

      {/* Application Footer */}
      <footer className="no-print" style={{
        textAlign: 'center',
        padding: '24px 20px',
        fontSize: '0.78rem',
        color: 'var(--text-whisper)',
        borderTop: '1px solid var(--border-subtle)',
        marginTop: 'auto'
      }}>
        <p>
          Sickle Mom · Omowunmi Maternal Wellness Platform.<br />
          An empathetic emotional sanctuary for sickle cell pregnancy. Not a replacement for professional clinical care.
        </p>
      </footer>
    </div>
  );
}

export default function App() {
  const [activeCheckinId, setActiveCheckinId] = useState(null);
  const [isTriageOpen, setIsTriageOpen] = useState(false);
  const navigate = useNavigate();

  const userId = getOrCreateUserId();

  const handleNavigate = (view, params = {}) => {
    if (params.checkinId) {
      setActiveCheckinId(params.checkinId);
    } else {
      setActiveCheckinId(null);
    }
    const targetPath = VIEW_TO_PATH[view] || '/sanctuary';
    navigate(targetPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<LandingView onOpenTriage={() => setIsTriageOpen(true)} />}
        />
        <Route
          path="/sanctuary"
          element={
            <WorkspaceLayout
              userId={userId}
              activeCheckinId={activeCheckinId}
              onNavigate={handleNavigate}
              onOpenTriage={() => setIsTriageOpen(true)}
            />
          }
        />
        <Route
          path="/checkin"
          element={
            <WorkspaceLayout
              userId={userId}
              activeCheckinId={activeCheckinId}
              onNavigate={handleNavigate}
              onOpenTriage={() => setIsTriageOpen(true)}
            />
          }
        />
        <Route
          path="/chat"
          element={
            <WorkspaceLayout
              userId={userId}
              activeCheckinId={activeCheckinId}
              onNavigate={handleNavigate}
              onOpenTriage={() => setIsTriageOpen(true)}
            />
          }
        />
        <Route
          path="/diary"
          element={
            <WorkspaceLayout
              userId={userId}
              activeCheckinId={activeCheckinId}
              onNavigate={handleNavigate}
              onOpenTriage={() => setIsTriageOpen(true)}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Clinical Triage Modal Dialog */}
      <TriageModal
        isOpen={isTriageOpen}
        onClose={() => setIsTriageOpen(false)}
      />
    </>
  );
}
