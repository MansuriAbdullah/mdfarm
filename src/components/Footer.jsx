import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '1rem' }}>
        <img src="/md flowers logo.png" alt="MD Farm Logo" style={{ height: '80px', marginBottom: '1rem' }} onError={(e) => e.target.style.display = 'none'} />
        <div className="footer-logo">MD Farm</div>
      </div>
      <div className="footer-tagline">Where Every Celebration Blooms</div>
      <div className="footer-divider"></div>
      <p style={{ fontSize: '.88rem', marginBottom: '.5rem', color: 'var(--text)' }}>
        📱 Mudar Bhai: <strong style={{ color: 'var(--gold-dark)' }}>9727236627</strong> &nbsp;|&nbsp; WhatsApp Bookings Welcome
      </p>
      <div className="footer-copy">© {new Date().getFullYear()} MD Farm. All Events · All Religions · All Celebrations.</div>
    </footer>
  );
};

export default Footer;
