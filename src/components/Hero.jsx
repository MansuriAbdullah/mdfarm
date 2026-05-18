import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="hero-content">
        <div className="hero-badge">✦ Premium Wedding Farm Venue ✦</div>
        <h1>Where Every<br /><em>Celebration</em><br />Blooms</h1>
        <p className="hero-sub">
          A lush, sprawling farm venue for Weddings, Nikahs, Receptions & Grand Celebrations.<br />
          Capacity up to 3,000 guests with premium packages tailored to your dream event.
        </p>
        <div className="hero-btns">
          <a href="#packages" className="btn-gold">Explore Packages</a>
          <a href="#calendar" className="btn-outline">View Festival Calendar</a>
        </div>
      </div>
      <div className="scroll-hint">↓ Scroll</div>
    </section>
  );
};

export default Hero;
