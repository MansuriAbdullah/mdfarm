import React from 'react';

const Packages = ({ openBooking }) => {
  return (
    <section id="packages" className="pkg-section animate-in visible">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="section-label">Our Offerings</div>
        <h2 className="section-title">Premium <em>Packages</em> for Every Scale</h2>
        <div className="divider"></div>
        <p className="section-sub">
          All packages include Farm Access · Water Services · LED Stadium Lighting · 2 Bridal Rooms · Garden Access · Food Preparation Area · Dining Area · Utensils as per guests.
        </p>
        <div className="pkg-grid">

          <div className="pkg-card">
            <div className="pkg-num">Package 01</div>
            <div className="pkg-name">Essentials</div>
            <div className="pkg-capacity">Basic Farm Experience</div>
            <ul className="pkg-features">
              <li>Farm access & beautiful garden</li>
              <li>LED stadium lighting (full farm)</li>
              <li>2 rooms for bride & family</li>
              <li>Water services throughout</li>
              <li>Food preparation area</li>
              <li>Dining area setup</li>
              <li>Complete utensils & bartan</li>
            </ul>
            <button className="pkg-book" onClick={() => openBooking('Package 1 – Essentials')}>Enquire on WhatsApp</button>
          </div>

          <div className="pkg-card">
            <div className="pkg-num">Package 02</div>
            <div className="pkg-name">Silver</div>
            <div className="pkg-capacity">Capacity: <strong>500–1,000</strong> Persons</div>
            <ul className="pkg-features">
              <li>Stage: 10×10 ft</li>
              <li>Entry Gate: 20×15 ft</li>
              <li>50 Cover Tables + 200 Chairs</li>
              <li>100 Cover Chairs + 15 Service Tables</li>
              <li>Partition Wall: 100 ft</li>
            </ul>
            <div className="pkg-extras">
              <div className="pkg-extras-title">Base Amenities Included</div>
              <div className="pkg-extras-list">Farm · Water · LED Lights · Bridal Rooms · Garden · Food Area · Dining · Utensils</div>
            </div>
            <button className="pkg-book" onClick={() => openBooking('Package 2 – Silver (500–1000 persons)')}>Enquire on WhatsApp</button>
          </div>

          <div className="pkg-card featured">
            <div className="pkg-badge">Popular</div>
            <div className="pkg-num">Package 03</div>
            <div className="pkg-name">Gold</div>
            <div className="pkg-capacity">Capacity: <strong>1,000–1,500</strong> Persons</div>
            <ul className="pkg-features">
              <li>Stage: 10×10 ft + Entry Gate: 20×15 ft</li>
              <li>100 Cover Tables + 400 Chairs</li>
              <li>200 Cover Chairs + 25 Service Tables</li>
              <li>6 Sofas + 4 Security Guards</li>
              <li>4 Staff for Washing Utensils</li>
              <li>Partition Wall: 100 ft</li>
            </ul>
            <div className="pkg-extras">
              <div className="pkg-extras-title">Base Amenities Included</div>
              <div className="pkg-extras-list">Farm · Water · LED Lights · Bridal Rooms · Garden · Food Area · Dining · Utensils</div>
            </div>
            <button className="pkg-book" onClick={() => openBooking('Package 3 – Gold (1000–1500 persons)')}>Enquire on WhatsApp</button>
          </div>

          <div className="pkg-card">
            <div className="pkg-num">Package 04</div>
            <div className="pkg-name">Platinum</div>
            <div className="pkg-capacity">Capacity: <strong>1,500–2,000</strong> Persons</div>
            <ul className="pkg-features">
              <li>Stage: 10×10 ft + Entry Gate: 20×15 ft</li>
              <li>120 Cover Tables + 480 Chairs</li>
              <li>250 Cover Chairs + 30 Service Tables</li>
              <li>6 Sofas + 4 Security Guards</li>
              <li>6 Staff for Washing Utensils</li>
              <li>Partition Wall: 100 ft</li>
            </ul>
            <div className="pkg-extras">
              <div className="pkg-extras-title">Base Amenities Included</div>
              <div className="pkg-extras-list">Farm · Water · LED Lights · Bridal Rooms · Garden · Food Area · Dining · Utensils</div>
            </div>
            <button className="pkg-book" onClick={() => openBooking('Package 4 – Platinum (1500–2000 persons)')}>Enquire on WhatsApp</button>
          </div>

          <div className="pkg-card">
            <div className="pkg-num">Package 05</div>
            <div className="pkg-name">Diamond</div>
            <div className="pkg-capacity">Capacity: <strong>2,000–2,500</strong> Persons</div>
            <ul className="pkg-features">
              <li>Stage: 10×10 ft + Entry Gate: 20×15 ft</li>
              <li>150 Cover Tables + 600 Chairs</li>
              <li>300 Cover Chairs + 35 Service Tables</li>
              <li>8 Sofas + 6 Security Guards</li>
              <li>8 Staff for Washing Utensils</li>
              <li>Partition Wall: 100 ft</li>
            </ul>
            <div className="pkg-extras">
              <div className="pkg-extras-title">Base Amenities Included</div>
              <div className="pkg-extras-list">Farm · Water · LED Lights · Bridal Rooms · Garden · Food Area · Dining · Utensils</div>
            </div>
            <button className="pkg-book" onClick={() => openBooking('Package 5 – Diamond (2000–2500 persons)')}>Enquire on WhatsApp</button>
          </div>

          <div className="pkg-card">
            <div className="pkg-num">Package 06</div>
            <div className="pkg-name">Royal</div>
            <div className="pkg-capacity">Capacity: <strong>2,500–3,000</strong> Persons</div>
            <ul className="pkg-features">
              <li>Stage: 10×10 ft + Entry Gate: 20×15 ft</li>
              <li>180 Cover Tables + 720 Chairs</li>
              <li>350 Cover Chairs + 40 Service Tables</li>
              <li>10 Sofas + 6 Security Guards</li>
              <li>10 Staff for Washing Utensils</li>
              <li>Partition Wall: 100 ft</li>
            </ul>
            <div className="pkg-extras">
              <div className="pkg-extras-title">Base Amenities Included</div>
              <div className="pkg-extras-list">Farm · Water · LED Lights · Bridal Rooms · Garden · Food Area · Dining · Utensils</div>
            </div>
            <button className="pkg-book" onClick={() => openBooking('Package 6 – Royal (2500–3000 persons)')}>Enquire on WhatsApp</button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Packages;
