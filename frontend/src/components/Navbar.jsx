import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 32px',
      backgroundColor: '#185FA5',
    }}>
      <Link to="/" style={{ color: '#fff', fontWeight: 500, fontSize: '18px', textDecoration: 'none' }}>
        JobBoard
      </Link>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/jobs" style={{ color: '#fff', textDecoration: 'none' }}>Browse Jobs</Link>

        {user ? (
          <>
            <Link
              to={user.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard'}
              style={{ color: '#fff', textDecoration: 'none' }}
            >
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: 'transparent',
                border: '1px solid #fff',
                color: '#fff',
                padding: '8px 16px',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#fff', textDecoration: 'none' }}>Log in</Link>
            <Link to="/register" style={{
              backgroundColor: '#639922',
              color: '#fff',
              padding: '8px 16px',
              borderRadius: '6px',
              textDecoration: 'none',
            }}>
              Post a Job
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;