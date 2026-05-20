import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createApplication } from '../../api/services';
import { Card, Btn, Field, inputStyle }
  from '../../components/UI';
import { useAuth } from '../../context/AuthContext';

export default function NewApplicationPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [form, setForm] = useState({
    deceasedName: '', deceasedDod: '',
    deceasedAge: '', deceasedAadhar: '',
    applicantRelation: '', applicantPhone: '',
    applicantAddress: '', bankAccount: '',
    bankName: '', ifscCode: '',
  });

  const set = k => e =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    const required = ['deceasedName', 'deceasedDod',
      'deceasedAge', 'applicantRelation', 'bankAccount'];
    if (required.some(k => !form[k])) {
      setError('Please fill all required fields.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await createApplication({
        ...form,
        deceasedAge: Number(form.deceasedAge),
      });
      navigate(`/application/${res.data.id}`);
    } catch (e) {
      setError(e.response?.data?.error ||
        'Failed to submit application.');
    } finally {
      setLoading(false);
    }
  };

  const inp = (key, placeholder, type = 'text') => (
    <input style={inputStyle} type={type}
      value={form[key]} onChange={set(key)}
      placeholder={placeholder} />
  );

  return (
    <div style={{ maxWidth: 820, margin: '0 auto',
      padding: '28px 20px' }}>
      <button onClick={() => navigate('/family')} style={{
        background: 'none', border: 'none',
        cursor: 'pointer', color: '#2563eb',
        fontSize: 14, fontWeight: 600,
        marginBottom: 16, padding: 0,
      }}>
        ← Back to Dashboard
      </button>

      <Card>
        <h2 style={{ margin: '0 0 6px', fontSize: 22,
          fontWeight: 800, color: '#1e3a5f' }}>
          📝 New Pension Application
        </h2>
        <p style={{ margin: '0 0 24px',
          color: '#6b7280', fontSize: 14 }}>
          Applicant: <b>{user?.fullName}</b>
        </p>

        {/* Deceased Details */}
        <div style={{ background: '#f8fafc',
          borderRadius: 12, padding: 20, marginBottom: 20 }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 15,
            fontWeight: 700, color: '#1e3a5f' }}>
            👤 Deceased Person Details
          </h3>
          <div style={{ display: 'grid',
            gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Field label="Full Name" required>
              {inp('deceasedName', 'Full name of deceased')}
            </Field>
            <Field label="Date of Death" required>
              {inp('deceasedDod', '', 'date')}
            </Field>
            <Field label="Age at Death" required>
              {inp('deceasedAge', 'e.g. 70', 'number')}
            </Field>
            <Field label="Aadhar Number">
              {inp('deceasedAadhar', 'Optional')}
            </Field>
          </div>
        </div>

        {/* Applicant Details */}
        <div style={{ background: '#f8fafc',
          borderRadius: 12, padding: 20, marginBottom: 20 }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 15,
            fontWeight: 700, color: '#1e3a5f' }}>
            👨‍👩‍👧 Applicant Details
          </h3>
          <div style={{ display: 'grid',
            gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Field label="Relation to Deceased" required>
              <select style={inputStyle}
                value={form.applicantRelation}
                onChange={set('applicantRelation')}>
                <option value="">Select relation</option>
                {['Wife','Husband','Son','Daughter',
                  'Father','Mother','Other'].map(r => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </Field>
            <Field label="Phone Number">
              {inp('applicantPhone', '9876543210', 'tel')}
            </Field>
            <Field label="Address">
              <textarea style={{ ...inputStyle,
                height: 72, resize: 'vertical' }}
                value={form.applicantAddress}
                onChange={set('applicantAddress')}
                placeholder="Full address" />
            </Field>
          </div>
        </div>

        {/* Bank Details */}
        <div style={{ background: '#f8fafc',
          borderRadius: 12, padding: 20, marginBottom: 20 }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 15,
            fontWeight: 700, color: '#1e3a5f' }}>
            🏦 Bank Details
          </h3>
          <div style={{ display: 'grid',
            gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Field label="Account Number" required>
              {inp('bankAccount', 'Bank account number')}
            </Field>
            <Field label="Bank Name">
              {inp('bankName', 'e.g. State Bank of India')}
            </Field>
            <Field label="IFSC Code">
              {inp('ifscCode', 'e.g. SBIN0001234')}
            </Field>
          </div>
        </div>

        {/* Notice */}
        <div style={{ background: '#f0fdf4',
          border: '1px solid #bbf7d0', borderRadius: 10,
          padding: '12px 16px', marginBottom: 20,
          fontSize: 13, color: '#166534' }}>
          📌 Pension of <b>₹5,000/month</b> will be
          sanctioned upon approval by all authorities.
        </div>

        {error && (
          <div style={{ background: '#fee2e2',
            color: '#dc2626', borderRadius: 8,
            padding: '10px 14px', marginBottom: 16,
            fontSize: 13 }}>
            ⚠️ {error}
          </div>
        )}

        <div style={{ display: 'flex', gap: 12 }}>
          <Btn variant="primary" onClick={handleSubmit}
            disabled={loading}>
            {loading ? 'Submitting...' : '✓ Submit Application'}
          </Btn>
          <Btn variant="ghost"
            onClick={() => navigate('/family')}>
            Cancel
          </Btn>
        </div>
      </Card>
    </div>
  );
}