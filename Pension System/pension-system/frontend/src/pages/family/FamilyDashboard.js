import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getApplications } from '../../api/services';
import { Card, StatusBadge, WorkflowTracker, Btn, Spinner, EmptyState, StatCard } from '../../components/UI';
import { useAuth } from '../../context/AuthContext';

export default function FamilyDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getApplications().then(r => setApps(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  const completed = apps.filter(a => a.status === 'COMPLETED').length;
  const pending = apps.filter(a => a.status !== 'COMPLETED' && a.status !== 'REJECTED').length;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '28px 20px' }}>
      <div style={{
        background: 'linear-gradient(135deg,#1e3a5f,#2563eb)',
        color: '#fff', borderRadius: 18, padding: '28px 32px', marginBottom: 24,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
            Welcome, {user?.fullName} 👋
          </h2>
          <p style={{ margin: '6px 0 0', opacity: 0.8, fontSize: 14 }}>
            Manage your family pension applications here.
          </p>
        </div>
        <Btn variant="ghost" onClick={() => navigate('/family/new')} style={{ whiteSpace: 'nowrap' }}>
          + New Application
        </Btn>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
        <StatCard number={apps.length} label="Total Applications" icon="📋" gradient="linear-gradient(135deg,#1e3a5f,#2563eb)" />
        <StatCard number={pending} label="In Progress" icon="⏳" gradient="linear-gradient(135deg,#d97706,#f59e0b)" />
        <StatCard number={completed} label="Completed" icon="✅" gradient="linear-gradient(135deg,#059669,#10b981)" />
      </div>

      <h3 style={{ margin: '0 0 16px', fontSize: 18, fontWeight: 700, color: '#1e3a5f' }}>
        My Applications
      </h3>

      {apps.length === 0 ? (
        <EmptyState icon="📭" title="No applications yet" subtitle="Click New Application to submit your first pension claim." />
      ) : (
        apps.map(app => (
          <Card key={app.id}
            style={{ cursor: 'pointer', border: '1.5px solid #f1f5f9' }}
            onClick={() => navigate(`/application/${app.id}`)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#1e3a5f' }}>{app.id}</div>
                <div style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>
                  Deceased: <b>{app.deceasedName}</b> · Relation: {app.applicantRelation}
                </div>
                <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>
                  Submitted: {app.submittedDate} | Pension: ₹{app.pensionAmount}/month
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