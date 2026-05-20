import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      background: 'linear-gradient(135deg,#0f2942,#1e3a5f,#1e40af)',
      color: '#fff', padding: '0 28px',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between',
      height: 66, position: 'sticky', top: 0, zIndex: 100,
      boxShadow: '0 2px 16px rgba(0,0,0,.35)',
    }}>
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
        onClick={() => navigate('/')}
      >
        <span style={{ fontSize: 30 }}>🏛️</span>
        <div>
          <div style={{ fontSize: 17, fontWeight: 800 }}>Family Pension Portal</div>
          <div style={{ fontSize: 10, opacity: 0.65 }}>Tamil Nadu Social Welfare Department</div>
        </div>
      </div>

      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{user.fullName}</div>
            <div style={{ fontSize: 11, opacity: 0.65 }}>{user.username}</div>
          </div>
          <span style={{
            padding: '4px 12px', borderRadius: 20,
            fontSize: 11, fontWeight: 700,
            background: 'rgba(255,255,255,0.2)',
            border: '1px solid rgba(255,255,255,.3)',
          }}>
            {user.role?.replace('_', ' ')}
          </span>
          <button onClick={handleLogout} style={{
            padding: '7px 16px', borderRadius: 8,
            border: '1px solid rgba(255,255,255,.35)',
            background: 'rgba(255,255,255,.1)',
            color: '#fff', cursor: 'pointer',
            fontSize: 13, fontWeight: 600,
          }}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}