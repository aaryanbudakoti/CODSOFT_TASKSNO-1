import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await login(email, password);
      navigate(data.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ background: 'var(--bg-soft)', minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div className="card" style={{
  maxWidth: '400px',
  width: '100%',
  boxShadow: '0 20px 60px -12px rgba(24, 95, 165, 0.25), 0 0 0 1px rgba(24, 95, 165, 0.06)',
}}>
        <h2 style={{ marginBottom: '6px' }}>Welcome back</h2>
        <p style={{ fontSize: '14px', marginBottom: '24px' }}>Log in to continue to JobBoard</p>

        <form onSubmit={handleSubmit}>
          <label className="field-label">Email</label>
          <input
            type="email"
            className="input"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label className="field-label">Password</label>
<div style={{ position: 'relative' }}>
  <input
    type={showPassword ? 'text' : 'password'}
    className="input"
    placeholder="••••••••"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
    style={{ paddingRight: '44px' }}
  />
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    style={{
      position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)',
      background: 'none', border: 'none', cursor: 'pointer', padding: '4px',
      color: 'var(--text-muted)', fontSize: '13px',
    }}
  >
    {showPassword ? 'Hide' : 'Show'}
  </button>
</div>

          {error && (
            <div className="badge badge-danger" style={{ display: 'block', padding: '10px 14px', marginBottom: '14px', fontWeight: 400 }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Log in
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '14px', marginTop: '20px' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--primary)' }}>Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;