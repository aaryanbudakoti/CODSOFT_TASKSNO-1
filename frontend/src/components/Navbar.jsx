import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const linkStyle = (path) => ({
    color: location.pathname === path ? 'var(--primary)' : 'var(--text-muted)',
    fontWeight: location.pathname === path ? 500 : 400,
    textDecoration: 'none',
    fontSize: '14.5px',
  });

  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: '#fff', borderBottom: '1px solid var(--border)' }}>
      <div style={{ height: '3px', background: 'linear-gradient(90deg, var(--primary), var(--accent))' }} />
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text)', fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: '18px', textDecoration: 'none' }}>
          <span style={{ width: '30px', height: '30px', borderRadius: '8px', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', fontWeight: 700 }}>J</span>
        Hirely
        </Link>

        {/* Desktop links */}
        <div className="nav-desktop" style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
          <Link to="/jobs" style={linkStyle('/jobs')}>Browse Jobs</Link>
          {user ? (
            <>
              <Link to={user.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard'} style={linkStyle(user.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard')}>
                Dashboard
              </Link>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" style={linkStyle('/login')}>Log in</Link>
              <Link to="/register" className="btn btn-accent btn-sm">Post a Job</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="nav-mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: 'none', background: 'none', border: 'none', fontSize: '22px', cursor: 'pointer' }}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="nav-mobile-menu" style={{ display: 'none', flexDirection: 'column', gap: '4px', padding: '12px 24px 20px', borderTop: '1px solid var(--border)' }}>
          <Link to="/jobs" onClick={() => setMenuOpen(false)} style={{ ...linkStyle('/jobs'), padding: '10px 0' }}>Browse Jobs</Link>
          {user ? (
            <>
              <Link to={user.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard'} onClick={() => setMenuOpen(false)} style={{ ...linkStyle('/dashboard'), padding: '10px 0' }}>
                Dashboard
              </Link>
              <button onClick={handleLogout} className="btn btn-outline btn-sm" style={{ marginTop: '8px', width: '100%' }}>Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} style={{ ...linkStyle('/login'), padding: '10px 0' }}>Log in</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="btn btn-accent btn-sm" style={{ marginTop: '8px', width: '100%' }}>Post a Job</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;