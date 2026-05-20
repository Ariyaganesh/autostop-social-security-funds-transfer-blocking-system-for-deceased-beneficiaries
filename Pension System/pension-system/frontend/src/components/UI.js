import React from 'react';

export const STATUS_CONFIG = {
  PENDING_VAO:            { label: 'Pending VAO',            color: '#b45309', bg: '#fef3c7', step: 1 },
  PENDING_TAHSILDAR:      { label: 'Pending Tahsildar',      color: '#1d4ed8', bg: '#dbeafe', step: 2 },
  PENDING_SOCIAL_WELFARE: { label: 'Pending Social Welfare', color: '#6d28d9', bg: '#ede9fe', step: 3 },
  PENDING_TREASURY:       { label: 'Pending Treasury',       color: '#0e7490', bg: '#cffafe', step: 4 },
  PENDING_BANK:           { label: 'Pending Bank',           color: '#c2410c', bg: '#ffedd5', step: 5 },
  COMPLETED:              { label: 'Completed',              color: '#065f46', bg: '#d1fae5', step: 6 },
  REJECTED:               { label: 'Rejected',               color: '#991b1b', bg: '#fee2e2', step: 0 },
};

export const WORKFLOW_STEPS = [
  { label: 'Family Submits',        icon: '👨‍👩‍👧' },
  { label: 'VAO Verifies',          icon: '📋' },
  { label: 'Tahsildar Approves',    icon: '🏛️' },
  { label: 'Social Welfare Check',  icon: '🤝' },
  { label: 'Treasury Verification', icon: '💰' },
  { label: 'Bank Processes',        icon: '🏦' },
  { label: 'Completed',             icon: '✅' },
];

export function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] ||
    { label: status, color: '#6b7280', bg: '#f3f4f6' };
  return (
    <span style={{
      display: 'inline-block', padding: '4px 12px',
      borderRadius: 20, fontSize: 12, fontWeight: 700,
      color: cfg.color, background: cfg.bg,
      border: `1px solid ${cfg.color}33`,
      whiteSpace: 'nowrap',
    }}>
      {cfg.label}
    </span>
  );
}

export function WorkflowTracker({ status }) {
  const currentStep = STATUS_CONFIG[status]?.step ?? 0;
  const isRejected  = status === 'REJECTED';
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start',
      gap: 0, overflowX: 'auto', padding: '8px 0' }}>
      {WORKFLOW_STEPS.map((s, i) => {
        const done   = !isRejected && currentStep > i;
        const active = !isRejected && currentStep === i;
        return (
          <div key={i} style={{ display: 'flex',
            alignItems: 'center', flex: 1, minWidth: 70 }}>
            <div style={{ textAlign: 'center', flex: 1 }}>
              <div style={{
                width: 34, height: 34, borderRadius: '50%',
                margin: '0 auto 6px', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                background: done ? '#10b981' : active ?
                  '#2563eb' : '#e5e7eb',
                color: (done || active) ? '#fff' : '#9ca3af',
                fontSize: done ? 16 : 13, fontWeight: 700,
                boxShadow: active ? '0 0 0 3px #bfdbfe' : 'none',
              }}>
                {done ? '✓' : s.icon}
              </div>
              <div style={{
                fontSize: 10, lineHeight: 1.3, textAlign: 'center',
                color: active ? '#2563eb' : done ?
                  '#10b981' : '#9ca3af',
                fontWeight: active ? 700 : 400,
              }}>
                {s.label}
              </div>
            </div>
            {i < WORKFLOW_STEPS.length - 1 && (
              <div style={{
                height: 2, flex: '0 0 12px', minWidth: 8,
                background: done ? '#10b981' : '#e5e7eb',
                marginBottom: 18,
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function Spinner({ size = 40 }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center',
      alignItems: 'center', padding: 40 }}>
      <div style={{
        width: size, height: size,
        border: `3px solid #e5e7eb`,
        borderTop: `3px solid #2563eb`,
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export function Card({ children, style = {}, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: '#fff',
        borderRadius: 16,
        boxShadow: '0 1px 8px rgba(0,0,0,.08)',
        padding: 24,
        marginBottom: 20,
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function StatCard({ number, label, icon, gradient }) {
  return (
    <div style={{
      background: gradient ||
        'linear-gradient(135deg,#1e3a5f,#2563eb)',
      color: '#fff', borderRadius: 14,
      padding: '20px 24px', textAlign: 'center',
    }}>
      <div style={{ fontSize: 26, marginBottom: 4 }}>{icon}</div>
      <div style={{ fontSize: 36, fontWeight: 800, lineHeight: 1 }}>
        {number}
      </div>
      <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>
        {label}
      </div>
    </div>
  );
}

export function Btn({ children, variant = 'primary',
  onClick, disabled, style = {}, type = 'button' }) {
  const variants = {
    primary: { background: 'linear-gradient(135deg,#1e3a5f,#2563eb)', color: '#fff' },
    success: { background: 'linear-gradient(135deg,#059669,#10b981)', color: '#fff' },
    danger:  { background: 'linear-gradient(135deg,#dc2626,#ef4444)', color: '#fff' },
    ghost:   { background: '#f1f5f9', color: '#374151', border: '1px solid #e5e7eb' },
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      style={{
        padding: '10px 20px', borderRadius: 10, border: 'none',
        fontSize: 14, fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1, transition: 'all .2s',
        ...variants[variant], ...style,
      }}>
      {children}
    </button>
  );
}

export function Field({ label, children, required }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: 13,
        fontWeight: 600, color: '#374151', marginBottom: 5 }}>
        {label} {required &&
          <span style={{ color: '#ef4444' }}>*</span>}
      </label>
      {children}
    </div>
  );
}

export const inputStyle = {
  width: '100%', padding: '10px 12px',
  border: '1.5px solid #e5e7eb', borderRadius: 8,
  fontSize: 14, boxSizing: 'border-box',
  outline: 'none', fontFamily: 'inherit',
};

export function EmptyState({ icon = '📭', title, subtitle }) {
  return (
    <Card style={{ textAlign: 'center', padding: '60px 20px' }}>
      <div style={{ fontSize: 52, marginBottom: 12 }}>{icon}</div>
      <div style={{ fontSize: 16, fontWeight: 700,
        color: '#374151' }}>{title}</div>
      {subtitle && <div style={{ fontSize: 13,
        color: '#9ca3af', marginTop: 6 }}>{subtitle}</div>}
    </Card>
  );
}