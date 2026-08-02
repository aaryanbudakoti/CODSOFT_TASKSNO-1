import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const linkStyle = (path) => ({
    color: location.pathname === path ? 'var(--primary)' : 'var(--text-muted)',
    fontWeight: location.pathname === path ? 500 : 400,
    textDecoration: 'none',
    fontSize: '14.5px',
    transition: 'color 0.18s ease',
  });

  return (
    <nav style={{
  position: 'sticky',
  top: 0,
  zIndex: 50,
  background: '#fff',
  borderBottom: '1px solid var(--border)',
  boxShadow: '0 1px 0 rgba(16,24,40,0.02)',
}}>
  <div style={{
    height: '3px',
    background: 'linear-gradient(90deg, var(--primary), var(--accent))',
  }} />
  <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '64px',
      }}>
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text)',
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 600,
          fontSize: '18px',
          textDecoration: 'none',
        }}>
          <span style={{
            width: '30px',
            height: '30px',
            borderRadius: '8px',
            background: 'var(--primary)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '15px',
            fontWeight: 700,
          }}>J</span>
          JobBoard
        </Link>

        <div style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
          <Link to="/jobs" style={linkStyle('/jobs')}>Browse Jobs</Link>

          {user ? (
            <>
              <Link
                to={user.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard'}
                style={linkStyle(user.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard')}
              >
                Dashboard
              </Link>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={linkStyle('/login')}>Log in</Link>
              <Link to="/register" className="btn btn-accent btn-sm">
                Post a Job
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;