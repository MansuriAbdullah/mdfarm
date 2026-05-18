import React, { useState } from 'react';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    event: '',
    guests: '',
    pkg: '',
    notes: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendWhatsApp = () => {
    const name = formData.name || 'Guest';
    const phone = formData.phone || 'Not provided';
    const date = formData.date || 'TBD';
    const event = formData.event || 'Not specified';
    const guests = formData.guests || 'Not specified';
    const pkg = formData.pkg || 'Not specified';
    const notes = formData.notes || 'None';
    
    const msg = `🌿 *MD FARM – Booking Enquiry*\n\n👤 *Name:* ${name}\n📞 *Phone:* ${phone}\n📅 *Event Date:* ${date}\n🎉 *Event Type:* ${event}\n👥 *Guest Count:* ${guests}\n📦 *Package:* ${pkg}\n📝 *Notes:* ${notes}\n\nPlease confirm availability. Thank you!`;
    window.open(`https://wa.me/919727236627?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="booking" className="booking-section animate-in visible">
      <div className="booking-grid">
        <div className="booking-info">
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">Book Your <em>Dream</em> Celebration</h2>
          <div className="divider"></div>
          <p className="section-sub">
            Send us your event details and we'll get back to you on WhatsApp within hours. All bookings and enquiries go directly to Mudar Bhai.
          </p>
          <div className="contact-items">
            <div className="contact-item">
              <div className="contact-icon">📱</div>
              <div>
                <div className="contact-label">WhatsApp / Call</div>
                <div className="contact-val">Mudar Bhai: 9727236627</div>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <div className="contact-label">Location</div>
                <div className="contact-val">MD Farm, Gujarat, India</div>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🕐</div>
              <div>
                <div className="contact-label">Available</div>
                <div className="contact-val">365 Days · All Events</div>
              </div>
            </div>
            <a href="https://wa.me/919727236627" target="_blank" rel="noreferrer" className="whatsapp-btn" style={{ marginTop: '8px' }}>
              <span className="whatsapp-icon">💬</span> Chat on WhatsApp Now
            </a>
          </div>
        </div>
        
        <div className="form-card">
          <div className="form-title">Send Booking Enquiry</div>
          <div className="form-row">
            <div className="form-group">
              <label>Your Name</label>
              <input type="text" name="name" placeholder="Full Name" onChange={handleChange} value={formData.name} />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" name="phone" placeholder="Mobile Number" onChange={handleChange} value={formData.phone} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Event Date</label>
              <input type="date" name="date" onChange={handleChange} value={formData.date} />
            </div>
            <div className="form-group">
              <label>Event Type</label>
              <select name="event" onChange={handleChange} value={formData.event}>
                <option value="">Select Event</option>
                <option>Wedding (Lagan)</option>
                <option>Nikah Ceremony</option>
                <option>Reception Party</option>
                <option>Sangeet / Mehendi</option>
                <option>Birthday Party</option>
                <option>Corporate Event</option>
                <option>Other Celebration</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Guest Count</label>
              <select name="guests" onChange={handleChange} value={formData.guests}>
                <option value="">Select Guests</option>
                <option>Up to 500 (Package 1)</option>
                <option>500–1000 (Package 2)</option>
                <option>1000–1500 (Package 3)</option>
                <option>1500–2000 (Package 4)</option>
                <option>2000–2500 (Package 5)</option>
                <option>2500–3000 (Package 6)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Package Interest</label>
              <select name="pkg" onChange={handleChange} value={formData.pkg}>
                <option value="">Select Package</option>
                <option>Package 1 – Essentials</option>
                <option>Package 2 – Silver</option>
                <option>Package 3 – Gold</option>
                <option>Package 4 – Platinum</option>
                <option>Package 5 – Diamond</option>
                <option>Package 6 – Royal</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Additional Notes</label>
            <textarea name="notes" placeholder="Any special requirements, questions..." onChange={handleChange} value={formData.notes}></textarea>
          </div>
          <button onClick={sendWhatsApp} className="whatsapp-btn">
            <span className="whatsapp-icon">💬</span> Send Enquiry via WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

export default Booking;
