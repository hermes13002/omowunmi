import { DangerCircleIcon as AlertCircle } from '@solar-icons/react/linear/danger-circle';
import { PhoneCallingRoundedIcon as Phone } from '@solar-icons/react/linear/phone-calling-rounded';
import { CloseCircleIcon as X } from '@solar-icons/react/linear/close-circle';
import { HeartPulse2Icon as HeartPulse } from '@solar-icons/react/linear/heart-pulse-2';
import { StethoscopeIcon as Stethoscope } from '@solar-icons/react/linear/stethoscope';

export default function TriageModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '38px', height: '38px', borderRadius: '50%',
              background: '#FFEDD5', color: '#9A3412',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <AlertCircle size={22} />
            </div>
            <h3>Clinical Safety & Triage</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close dialog">
            <X size={20} />
          </button>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Because you are expecting and living with <strong>Sickle Cell Disease (SCD)</strong>,
            your body is doing extraordinary work. However, certain symptoms cannot wait and require
            immediate evaluation from your healthcare team.
          </p>
        </div>

        <div style={{
          background: 'var(--alert-bg)',
          border: '1.5px solid var(--alert-border)',
          borderRadius: 'var(--radius-md)',
          padding: '16px',
          marginBottom: '20px'
        }}>
          <h4 style={{ color: 'var(--alert-text)', fontSize: '0.95rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <HeartPulse size={18} /> Immediate Red Flag Symptoms
          </h4>
          <ul style={{ paddingLeft: '20px', fontSize: '0.86rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li><strong>Acute Vaso-Occlusive Pain Crisis</strong> unresponsive to home oral hydration and prescribed analgesia.</li>
            <li><strong>Chest syndrome signs:</strong> Chest pain, sudden shortness of breath, fever, or persistent cough.</li>
            <li><strong>Decreased fetal movement:</strong> Baby moving noticeably less than normal.</li>
            <li><strong>Vaginal bleeding</strong> or sudden leakage of clear fluid.</li>
            <li><strong>High fever</strong> (over 101°F / 38.3°C) or severe shaking chills.</li>
            <li><strong>Neurological symptoms:</strong> Severe sudden headache, visual disturbances, or numbness.</li>
          </ul>
        </div>

        <div style={{
          background: 'var(--bg-sanctuary)',
          border: '1px solid var(--border-card)',
          borderRadius: 'var(--radius-md)',
          padding: '16px',
          marginBottom: '24px'
        }}>
          <h4 style={{ color: 'var(--primary)', fontSize: '0.92rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Stethoscope size={18} /> Recommended Next Steps
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '12px' }}>
            1. Call your <strong>Obstetric Triage / Labor & Delivery Unit</strong> or Hematologist immediately.<br />
            2. If you are experiencing difficulty breathing or severe acute crisis, proceed to the nearest Emergency Room and inform triage right away that you are <strong>pregnant with Sickle Cell Disease</strong>.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <a
              href="tel:911"
              style={{
                background: '#EF4444',
                color: '#FFFFFF',
                borderRadius: 'var(--radius-pill)',
                padding: '8px 16px',
                fontSize: '0.82rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Phone size={14} /> Call 911 (Emergency)
            </a>
            <a
              href="tel:18339435746"
              style={{
                background: 'var(--primary)',
                color: '#FFFFFF',
                borderRadius: 'var(--radius-pill)',
                padding: '8px 16px',
                fontSize: '0.82rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Phone size={14} /> Maternal Health Hotline (1-833-943-5746)
            </a>
          </div>
        </div>

        <button className="btn-primary" style={{ width: '100%' }} onClick={onClose}>
          I Understand, Return to Sanctuary
        </button>
      </div>
    </div>
  );
}
