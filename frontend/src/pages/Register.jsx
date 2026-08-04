import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Register() {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'candidate', companyName: '',
  });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await register(formData);
      navigate(data.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={{ background: 'var(--bg-soft)', minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div className="card" style={{
  maxWidth: '420px',
  width: '100%',
  boxShadow: '0 20px 60px -12px rgba(99, 153, 34, 0.25), 0 0 0 1px rgba(99, 153, 34, 0.06)',
}}>
        <h2 style={{ marginBottom: '6px' }}>Create your account</h2>
        <p style={{ fontSize: '14px', marginBottom: '24px' }}>Join JobBoard to get started</p>

        <form onSubmit={handleSubmit}>
          <label className="field-label">Full name</label>
          <input name="name" className="input" placeholder="Your name" value={formData.name} onChange={handleChange} required />

          <label className="field-label">Email</label>
          <input name="email" type="email" className="input" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />

          <label className="field-label">Password</label>
<div style={{ position: 'relative' }}>
  <input
    name="password"
    type={showPassword ? 'text' : 'password'}
    className="input"
    placeholder="••••••••"
    value={formData.password}
    onChange={handleChange}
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

          <label className="field-label">I am a</label>
          <select name="role" className="input" value={formData.role} onChange={handleChange}>
            <option value="candidate">Candidate</option>
            <option value="employer">Employer</option>
          </select>

          {formData.role === 'employer' && (
            <>
              <label className="field-label">Company name</label>
              <input name="companyName" className="input" placeholder="Company name" value={formData.companyName} onChange={handleChange} />
            </>
          )}

          {error && (
            <div className="badge badge-danger" style={{ display: 'block', padding: '10px 14px', marginBottom: '14px', fontWeight: 400 }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-accent" style={{ width: '100%' }}>
            Register
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '14px', marginTop: '20px' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)' }}>Log in</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;