import React from 'react';

const About = () => {
  return (
    <section id="about" style={{ background: '#fff' }}>
      <div className="about-grid animate-in visible">
        <div>
          <div className="section-label">About MD Farm</div>
          <h2 className="section-title">Gujarat's Most <em>Beloved</em> Wedding Farm</h2>
          <div className="divider"></div>
          <p className="section-sub">
            MD Farm is a premier outdoor wedding and event venue set amid lush gardens, offering an enchanting backdrop for your most treasured life moments — from grand weddings and intimate Nikahs to milestone parties and corporate gatherings.
          </p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7, marginTop: '1rem', maxWidth: '540px' }}>
            With state-of-the-art LED stadium lighting, beautifully appointed bridal rooms, full catering facilities, and dedicated service staff, we ensure a seamless celebration you'll remember forever.
          </p>
          <div className="about-stats">
            <div className="stat-box"><div className="stat-num">6</div><div className="stat-lbl">Premium Packages</div></div>
            <div className="stat-box"><div className="stat-num">3000+</div><div className="stat-lbl">Guest Capacity</div></div>
            <div className="stat-box"><div className="stat-num">365</div><div className="stat-lbl">Days Available</div></div>
            <div className="stat-box"><div className="stat-num">100%</div><div className="stat-lbl">Satisfied Clients</div></div>
          </div>
        </div>
        <div className="about-img">
          <img src="/md flowers logo.png" alt="MD Farm Logo" style={{ width: '80%', height: '80%', objectFit: 'contain', zIndex: 1 }} onError={(e) => e.target.style.display = 'none'} />
        </div>
      </div>
    </section>
  );
};

export default About;
