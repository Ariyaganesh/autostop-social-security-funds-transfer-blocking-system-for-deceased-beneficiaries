import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import { Spinner } from './components/UI';
import LoginPage from './pages/LoginPage';
import ApplicationDetailPage from './pages/ApplicationDetailPage';
import FamilyDashboard from './pages/family/FamilyDashboard';
import NewApplicationPage from './pages/family/NewApplicationPage';
import OfficerDashboard from './pages/officer/OfficerDashboard';

function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();
  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role))
    return <Navigate to="/" replace />;
  return children;
}

function HomeRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'FAMILY' ? '/family' : '/officer'} replace />;
}

function Layout({ children }) {
  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', fontFamily: 'Segoe UI, sans-serif' }}>
      <Navbar />
      <main>{children}</main>
    </div>
  );
}

const OFFICER_ROLES = ['VAO','TAHSILDAR','SOCIAL_WELFARE','TREASURY','BANK','ADMIN'];

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Layout><HomeRedirect /></Layout>} />
      <Route path="/family" element={<Layout><ProtectedRoute allowedRoles={['FAMILY']}><FamilyDashboard /></ProtectedRoute></Layout>} />
      <Route path="/family/new" element={<Layout><ProtectedRoute allowedRoles={['FAMILY']}><NewApplicationPage /></ProtectedRoute></Layout>} />
      <Route path="/officer" element={<Layout><ProtectedRoute allowedRoles={OFFICER_ROLES}><OfficerDashboard /></ProtectedRoute></Layout>} />
      <Route path="/application/:id" element={<Layout><ProtectedRoute><ApplicationDetailPage /></ProtectedRoute></Layout>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}