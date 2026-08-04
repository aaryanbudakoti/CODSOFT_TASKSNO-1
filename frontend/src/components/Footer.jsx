function Footer() {
  return (
    <footer style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--border)', marginTop: '64px' }}>
      <div className="container" style={{ padding: '40px 24px 28px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '24px',
          marginBottom: '24px',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{
                width: '26px', height: '26px', borderRadius: '7px',
                background: 'var(--primary)', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '13px', fontWeight: 700,
              }}>J</span>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: '15px' }}>
                Hirely
              </span>
            </div>
            <p style={{ fontSize: '13.5px', maxWidth: '260px' }}>
              Connecting great talent with real opportunities, every day.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
            <div>
              <p style={{ fontSize: '12.5px', fontWeight: 500, color: 'var(--text)', marginBottom: '10px' }}>Company</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <small>About</small>
                <small>Contact</small>
              </div>
            </div>
            <div>
              <p style={{ fontSize: '12.5px', fontWeight: 500, color: 'var(--text)', marginBottom: '10px' }}>Legal</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <small>Privacy</small>
                <small>Terms</small>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '18px' }}>
          <small>© 2026 Hirely. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;