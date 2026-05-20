import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getApplicationById, takeAction }
  from '../api/services';
import { Card, StatusBadge, WorkflowTracker,
  Btn, Spinner, inputStyle } from '../components/UI';
import { useAuth } from '../context/AuthContext';

const ROLE_CAN_ACT = {
  VAO:            'PENDING_VAO',
  TAHSILDAR:      'PENDING_TAHSILDAR',
  SOCIAL_WELFARE: 'PENDING_SOCIAL_WELFARE',
  TREASURY:       'PENDING_TREASURY',
  BANK:           'PENDING_BANK',
};

function InfoRow({ label, value }) {
  return (
    <tr>
      <td style={{ color: '#6b7280', padding: '7px 0',
        width: '44%', fontSize: 13 }}>{label}</td>
      <td style={{ fontWeight: 600, color: '#1e3a5f',
        fontSize: 13 }}>{value || '—'}</td>
    </tr>
  );
}

export default function ApplicationDetailPage() {
  const { id }   = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [app, setApp]       = useState(null);
  const [note, setNote]     = useState('');
  const [loading, setLoading]   = useState(true);
  const [acting, setActing]     = useState(false);
  const [showReject, setShowReject] = useState(false);
  const [error, setError]   = useState('');

  useEffect(() => {
    getApplicationById(id)
      .then(r => setApp(r.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (!app) return (
    <div style={{ padding: 40, textAlign: 'center',
      color: '#ef4444' }}>
      Application not found.
    </div>
  );

  const canAct = ROLE_CAN_ACT[user?.role] === app.status;
  const backPath = user?.role === 'FAMILY' ?
    '/family' : '/officer';

  const handleAction = async (action) => {
    if (action === 'REJECT' && !note) {
      setError('Please add a reason for rejection.');
      return;
    }
    setActing(true);
    setError('');
    try {
      const res = await takeAction(id, action, note);
      setApp(res.data);
      setNote('');
      setShowReject(false);
    } catch (e) {
      setError(e.response?.data?.error ||
        'Action failed.');
    } finally {
      setActing(false);
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto',
      padding: '28px 20px' }}>

      <button onClick={() => navigate(backPath)} style={{
        background: 'none', border: 'none',
        cursor: 'pointer', color: '#2563eb',
        fontSize: 14, fontWeight: 600,
        marginBottom: 16, padding: 0,
      }}>
        ← Back to Dashboard
      </button>

      {/* Header */}
      <Card>
        <div style={{ display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center', marginBottom: 14 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 22,
              fontWeight: 800, color: '#1e3a5f' }}>
              {app.id}
            </h2>
            <div style={{ fontSize: 13,
              color: '#6b7280', marginTop: 3 }}>
              Submitted on {app.submittedDate}
            </div>
          </div>
          <StatusBadge status={app.status} />
        </div>
        <WorkflowTracker status={app.status} />
      </Card>

      {/* Details Grid */}
      <div style={{ display: 'grid',
        gridTemplateColumns: '1fr 1fr', gap: 20 }}>

        <Card>
          <h3 style={{ margin: '0 0 14px', fontSize: 15,
            fontWeight: 700, color: '#1e3a5f' }}>
            👤 Deceased Details
          </h3>
          <table style={{ width: '100%',
            borderCollapse: 'collapse' }}>
            <tbody>
              <InfoRow label="Full Name"
                value={app.deceasedName} />
              <InfoRow label="Date of Death"
                value={app.deceasedDod} />
              <InfoRow label="Age"
                value={app.deceasedAge ?
                  `${app.deceasedAge} years` : null} />
              <InfoRow label="Aadhar"
                value={app.deceasedAadhar} />
            </tbody>
          </table>
        </Card>

        <Card>
          <h3 style={{ margin: '0 0 14px', fontSize: 15,
            fontWeight: 700, color: '#1e3a5f' }}>
            👨‍👩‍👧 Applicant Details
          </h3>
          <table style={{ width: '100%',
            borderCollapse: 'collapse' }}>
            <tbody>
              <InfoRow label="Name"
                value={app.applicantName} />
              <InfoRow label="Relation"
                value={app.applicantRelation} />
              <InfoRow label="Phone"
                value={app.applicantPhone} />
              <InfoRow label="Address"
                value={app.applicantAddress} />
            </tbody>
          </table>
        </Card>

        <Card>
          <h3 style={{ margin: '0 0 14px', fontSize: 15,
            fontWeight: 700, color: '#1e3a5f' }}>
            🏦 Bank Details
          </h3>
          <table style={{ width: '100%',
            borderCollapse: 'collapse' }}>
            <tbody>
              <InfoRow label="Account No."
                value={app.bankAccount} />
              <InfoRow label="Bank Name"
                value={app.bankName} />
              <InfoRow label="IFSC Code"
                value={app.ifscCode} />
              <InfoRow label="Pension Amount"
                value={`₹${app.pensionAmount}/month`} />
            </tbody>
          </table>
        </Card>

        {/* History */}
        <Card>
          <h3 style={{ margin: '0 0 14px', fontSize: 15,
            fontWeight: 700, color: '#1e3a5f' }}>
            📋 Application History
          </h3>
          <div style={{ position: 'relative',
            paddingLeft: 20 }}>
            {app.history?.map((h, i) => (
              <div key={i} style={{ position: 'relative',
                marginBottom: 14, paddingLeft: 14 }}>
                <div style={{
                  position: 'absolute', left: -8, top: 4,
                  width: 14, height: 14, borderRadius: '50%',
                  background: '#10b981',
                  border: '2px solid #fff',
                  boxShadow: '0 0 0 2px #10b981',
                }} />
                <div style={{ fontSize: 13, fontWeight: 700,
                  color: '#1e3a5f' }}>{h.stage}</div>
                <div style={{ fontSize: 12,
                  color: '#6b7280' }}>
                  {h.actionDate ? new Date(h.actionDate)
                    .toLocaleDateString('en-IN') : ''}
                  &nbsp;·&nbsp;{h.actionByName}
                </div>
                <div style={{ fontSize: 12,
                  color: '#374151', marginTop: 2 }}>
                  {h.note}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Completed Banner */}
      {app.status === 'COMPLETED' && (
        <div style={{
          background: 'linear-gradient(135deg,#059669,#10b981)',
          color: '#fff', borderRadius: 16,
          padding: '24px 28px', marginTop: 4,
        }}>
          <div style={{ fontSize: 22, marginBottom: 8 }}>
            🎉 Application Completed!
          </div>
          <div style={{ opacity: 0.9, fontSize: 14 }}>
            Pension of ₹{app.pensionAmount}/month approved
            and will be credited to {app.bankAccount}.
          </div>
        </div>
      )}

      {/* Action Panel */}
      {canAct && app.status !== 'REJECTED' && (
        <Card style={{ border: '2px solid #3b82f6' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 15,
            fontWeight: 700, color: '#1e3a5f' }}>
            ✍️ Your Action Required
          </h3>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 13,
              fontWeight: 600, color: '#374151',
              marginBottom: 5 }}>
              Remarks / Notes
            </label>
            <textarea style={{ ...inputStyle,
              height: 80, resize: 'vertical' }}
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Add your official remarks..." />
          </div>

          {error && (
            <div style={{ background: '#fee2e2',
              color: '#dc2626', borderRadius: 8,
              padding: '9px 12px', marginBottom: 12,
              fontSize: 13 }}>
              ⚠️ {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: 12 }}>
            <Btn variant="success"
              onClick={() => handleAction('APPROVE')}
              disabled={acting}>
              {acting ? 'Processing...' : '✓ Approve & Forward'}
            </Btn>
            <Btn variant="danger"
              onClick={() => setShowReject(!showReject)}>
              ✗ Reject
            </Btn>
          </div>

          {showReject && (
            <div style={{ marginTop: 14,
              background: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: 10, padding: 16 }}>
              <p style={{ margin: '0 0 10px',
                color: '#dc2626', fontSize: 13,
                fontWeight: 600 }}>
                ⚠️ This will permanently reject
                the application.
              </p>
              <Btn variant="danger"
                onClick={() => handleAction('REJECT')}
                disabled={acting}>
                Confirm Rejection
              </Btn>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}