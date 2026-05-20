import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getApplications, getDashboardStats } from '../../api/services';
import { Card, StatusBadge, WorkflowTracker, StatCard, Spinner, EmptyState, STATUS_CONFIG } from '../../components/UI';
import { useAuth } from '../../context/AuthContext';

const ROLE_PENDING = {
  VAO:            'PENDING_VAO',
  TAHSILDAR:      'PENDING_TAHSILDAR',
  SOCIAL_WELFARE: 'PENDING_SOCIAL_WELFARE',
  TREASURY:       'PENDING_TREASURY',
  BANK:           'PENDING_BANK',
};

export default function OfficerDashboard() {
  const { user }  = useAuth();
  const navigate  = useNavigate();
  const [apps, setApps]       = useState([]);
  const [stats, setStats]     = useState(null);
  const [filter, setFilter]   = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getApplications(),
      getDashboardStats()
    ]).then(([appsRes, statsRes]) => {
      setApps(appsRes.data);
      setStats(statsRes.data);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  const myPendingStatus = ROLE_PENDING[user?.role];
  const myPending = apps.filter(a => a.status === myPendingStatus);
  const filtered = filter === 'ALL'
    ? apps
    : apps.filter(a => a.status === filter);

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 20px' }}>

      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg,#1e3a5f,#2563eb)',
        color: '#fff', borderRadius: 18,
        padding: '24px 32px', marginBottom: 24,
      }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
          {user?.role?.replace('_', ' ')} Dashboard
        </h2>
        <p style={{ margin: '5px 0 0', opacity: 0.8, fontSize: 14 }}>
          Welcome, {user?.fullName} &nbsp;·&nbsp;
          {myPending.length > 0 ? (
            <span style={{ color: '#fde68a', fontWeight: 700 }}>
              ⚠️ {myPending.length} application(s) awaiting your action
            </span>
          ) : (
            <span>No pending actions right now.</span>
          )}
        </p>
      </div>

      {/* Stats */}
      {stats && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 14, marginBottom: 24,
        }}>
          <StatCard
            number={stats.total}
            label="Total"
            icon="📋"
            gradient="linear-gradient(135deg,#1e3a5f,#2563eb)"
          />
          <StatCard
            number={stats.inProgress}
            label="In Progress"
            icon="⏳"
            gradient="linear-gradient(135deg,#d97706,#f59e0b)"
          />
          <StatCard
            number={stats.completed}
            label="Completed"
            icon="✅"
            gradient="linear-gradient(135deg,#059669,#10b981)"
          />
          <StatCard
            number={stats.rejected}
            label="Rejected"
            icon="❌"
            gradient="linear-gradient(135deg,#dc2626,#ef4444)"
          />
        </div>
      )}

      {/* Filter Tabs */}
      <div style={{
        display: 'flex', gap: 8,
        flexWrap: 'wrap', marginBottom: 18,
      }}>
        {['ALL', ...Object.keys(STATUS_CONFIG)].map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            style={{
              padding: '7px 14px', borderRadius: 20,
              fontSize: 12, fontWeight: 600,
              cursor: 'pointer',
              border: '1.5px solid ' + (filter === s ? '#1e3a5f' : '#e5e7eb'),
              background: filter === s ? '#1e3a5f' : '#fff',
              color: filter === s ? '#fff' : '#374151',
            }}
          >
            {s === 'ALL' ? 'All' : STATUS_CONFIG[s]?.label}
            {s === myPendingStatus && myPending.length > 0 && (
              <span style={{
                marginLeft: 6,
                background: '#ef4444',
                color: '#fff',
                borderRadius: 20,
                padding: '1px 6px',
                fontSize: 11,
              }}>
                {myPending.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Applications List */}
      {filtered.length === 0 ? (
        <EmptyState
          icon="📭"
          title="No applications found"
          subtitle="Try a different filter."
        />
      ) : (
        filtered.map(app => (
          <Card
            key={app.id}
            style={{
              cursor: 'pointer',
              border: app.status === myPendingStatus
                ? '2px solid #3b82f6'
                : '1.5px solid #f1f5f9',
            }}
            onClick={() => navigate(`/application/${app.id}`)}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 12,
            }}>
              <div>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <span style={{
                    fontSize: 15, fontWeight: 700, color: '#1e3a5f',
                  }}>
                    {app.id}
                  </span>
                  {app.status === myPendingStatus && (
                    <span style={{
                      fontSize: 11, fontWeight: 700,
                      color: '#1d4ed8', background: '#dbeafe',
                      padding: '2px 8px', borderRadius: 20,
                    }}>
                      Action Required
                    </span>
                  )}
                </div>
                <div style={{ fontSize: 13, color: '#6b7280', marginTop: 3 }}>
                  Deceased: <b>{app.deceasedName}</b>
                  &nbsp;·&nbsp;
                  Applicant: {app.applicantName}
                </div>
                <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>
                  Submitted: {app.submittedDate}
                  &nbsp;|&nbsp;
                  Pension: ₹{app.pensionAmount}/month
                </div>
              </div>
              <StatusBadge status={app.status} />
            </div>
            <WorkflowTracker status={app.status} />
          </Card>
        ))
      )}

    </div>
  );
}