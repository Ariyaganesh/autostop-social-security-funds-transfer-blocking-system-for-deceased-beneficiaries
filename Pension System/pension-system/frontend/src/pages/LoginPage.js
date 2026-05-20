import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Btn, inputStyle } from '../components/UI';

/*const QUICK_LOGINS = [
  { label: 'Family',         u: 'family1',    p: 'password123' },
  { label: 'VAO',            u: 'vao1',       p: 'password123' },
  { label: 'Tahsildar',      u: 'tahsildar1', p: 'password123' },
  { label: 'Social Welfare', u: 'welfare1',   p: 'password123' },
  { label: 'Treasury',       u: 'treasury1',  p: 'password123' },
  { label: 'Bank',           u: 'bank1',      p: 'password123' },
];*/

export default function LoginPage() {
  const { login }  = useAuth();
  const navigate   = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      setError('Please enter username and password.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const user = await login(username, password);
      navigate(user.role === 'FAMILY' ? '/family' : '/officer');
    } catch (e) {
      setError(e.response?.data?.error ||
        'Login failed. Check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,#0f2942 0%,#1e3a5f 50%,#1d4ed8 100%)',
      display: 'flex', alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        width: 430, background: '#fff',
        borderRadius: 24, padding: '44px 40px',
        boxShadow: '0 24px 80px rgba(0,0,0,.4)',
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 34 }}>
          <div style={{ fontSize: 46, marginBottom: 10 }}>🏛️</div>
          <h1 style={{ margin: 0, fontSize: 22,
            fontWeight: 800, color: '#1e3a5f' }}>
            Family Pension Portal
          </h1>
          <p style={{ margin: '6px 0 0',
            fontSize: 13, color: '#6b7280' }}>
            Tamil Nadu Social Welfare Department
          </p>
        </div>

        {/* Username */}
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: 'block', fontSize: 13,
            fontWeight: 600, color: '#374151', marginBottom: 5 }}>
            Username
          </label>
          <input style={inputStyle} value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="Enter your username"
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', fontSize: 13,
            fontWeight: 600, color: '#374151', marginBottom: 5 }}>
            Password
          </label>
          <input style={inputStyle} type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
        </div>

        {/* Error */}
        {error && (
          <div style={{ color: '#dc2626', fontSize: 13,
            marginBottom: 14, padding: '9px 12px',
            background: '#fee2e2', borderRadius: 8 }}>
            ⚠️ {error}
          </div>
        )}

        {/* Login Button */}
        <Btn variant="primary" onClick={handleLogin}
          disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Signing in...' : 'Sign In →'}
        </Btn>

       
      </div>
    </div>
  );
}