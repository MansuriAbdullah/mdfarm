import React from 'react';

const Events = () => {
  return (
    <section id="events" className="events-section">
      <div style={{ maxWidth: '1100px', margin: '0 auto' }} className="animate-in visible">
        <div className="section-label">We Host</div>
        <h2 className="section-title">Every Celebration, Every <em>Faith</em></h2>
        <div className="divider" style={{ background: 'linear-gradient(90deg, var(--gold), transparent)' }}></div>
        <div className="events-grid">
          <div className="event-card"><div className="event-icon">💍</div><div className="event-name">Wedding</div><div className="event-type">Hindu / All Religions</div></div>
          <div className="event-card"><div className="event-icon">🌙</div><div className="event-name">Nikah</div><div className="event-type">Islamic Ceremony</div></div>
          <div className="event-card"><div className="event-icon">🎉</div><div className="event-name">Reception</div><div className="event-type">All Celebrations</div></div>
          <div className="event-card"><div className="event-icon">🎂</div><div className="event-name">Birthday Party</div><div className="event-type">Private Events</div></div>
          <div className="event-card"><div className="event-icon">🌸</div><div className="event-name">Sangeet</div><div className="event-type">Pre-Wedding</div></div>
          <div className="event-card"><div className="event-icon">💛</div><div className="event-name">Haldi & Mehndi</div><div className="event-type">Ceremony Events</div></div>
          <div className="event-card"><div className="event-icon">🏢</div><div className="event-name">Corporate</div><div className="event-type">Official Events</div></div>
          <div className="event-card"><div className="event-icon">✨</div><div className="event-name">Any Festival</div><div className="event-type">All Occasions</div></div>
        </div>
      </div>
    </section>
  );
};

export default Events;
