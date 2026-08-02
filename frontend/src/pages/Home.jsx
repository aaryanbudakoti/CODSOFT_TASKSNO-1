import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <section style={{
        backgroundImage: 'linear-gradient(rgba(12,68,124,0.85), rgba(24,95,165,0.85)), url(https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=70)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: '#fff',
        padding: '100px 24px',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '14px', color: '#B5D4F4', marginBottom: '10px', letterSpacing: '0.5px' }}>
          4,500+ jobs listed
        </p>
        <h1 style={{ fontSize: '44px', margin: '0 0 16px' }}>
          Find your dream job
        </h1>
        <p style={{ fontSize: '17px', color: '#E6F1FB', marginBottom: '32px', maxWidth: '480px', marginLeft: 'auto', marginRight: 'auto' }}>
          Browse curated roles from real employers, updated daily.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
          <Link to="/jobs" className="btn btn-primary">Browse Jobs</Link>
          <Link to="/register" className="btn btn-outline">Post a Job</Link>
        </div>
      </section>

      <section className="container" style={{ padding: '72px 24px', textAlign: 'center' }}>
  <h2 style={{ fontSize: '26px', marginBottom: '48px' }}>Why job seekers choose us</h2>
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
    <div className="card card-hover">
      <div style={{
        width: '44px', height: '44px', borderRadius: '12px',
        background: 'var(--primary-light)', color: 'var(--primary-dark)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '20px', margin: '0 auto 16px',
      }}>✓</div>
      <h3 style={{ fontSize: '17px', marginBottom: '8px' }}>Verified employers</h3>
      <p style={{ fontSize: '14px', margin: 0 }}>
        Every job comes from a registered company, not a scraped listing.
      </p>
    </div>

    <div className="card card-hover">
      <div style={{
        width: '44px', height: '44px', borderRadius: '12px',
        background: 'var(--accent-light)', color: 'var(--accent-dark)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '20px', margin: '0 auto 16px',
      }}>⚡</div>
      <h3 style={{ fontSize: '17px', marginBottom: '8px' }}>One-click apply</h3>
      <p style={{ fontSize: '14px', margin: 0 }}>
        Upload your resume once and apply to roles in seconds.
      </p>
    </div>

    <div className="card card-hover">
      <div style={{
        width: '44px', height: '44px', borderRadius: '12px',
        background: 'var(--warning-light)', color: 'var(--warning)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '20px', margin: '0 auto 16px',
      }}>📊</div>
      <h3 style={{ fontSize: '17px', marginBottom: '8px' }}>Track everything</h3>
      <p style={{ fontSize: '14px', margin: 0 }}>
        See the live status of every application from your dashboard.
      </p>
    </div>
  </div>
</section>
    </div>
  );
}

export default Home;