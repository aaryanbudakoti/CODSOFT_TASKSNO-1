function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', marginTop: '64px' }}>
      <div className="container" style={{
        padding: '32px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            width: '24px', height: '24px', borderRadius: '6px',
            background: 'var(--primary)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '12px', fontWeight: 700,
          }}>J</span>
          <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: '14px' }}>
            JobBoard
          </span>
        </div>

        <div style={{ display: 'flex', gap: '24px', fontSize: '13.5px' }}>
          <span style={{ color: 'var(--text-muted)' }}>About</span>
          <span style={{ color: 'var(--text-muted)' }}>Contact</span>
          <span style={{ color: 'var(--text-muted)' }}>Privacy</span>
        </div>

        <small>© 2026 JobBoard. All rights reserved.</small>
      </div>
    </footer>
  );
}

export default Footer;