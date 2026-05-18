import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Calendar from './components/Calendar';
import Packages from './components/Packages';
import Booking from './components/Booking';
import Footer from './components/Footer';

const App = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState('');
  const [modalForm, setModalForm] = useState({ name: '', phone: '', date: '', event: 'Wedding (Lagan)' });

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if(e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  const openBooking = (pkgName) => {
    setSelectedPkg(pkgName);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const handleModalChange = (e) => {
    setModalForm({ ...modalForm, [e.target.name]: e.target.value });
  };

  const sendModalWhatsApp = () => {
    const name = modalForm.name || 'Guest';
    const phone = modalForm.phone || 'Not provided';
    const date = modalForm.date || 'TBD';
    const event = modalForm.event || 'Not specified';
    const msg = `🌿 *MD FARM – Package Enquiry*\n\n📦 *Package:* ${selectedPkg}\n👤 *Name:* ${name}\n📞 *Phone:* ${phone}\n📅 *Event Date:* ${date}\n🎉 *Event Type:* ${event}\n\nKindly confirm availability. Thank you!`;
    window.open(`https://wa.me/919727236627?text=${encodeURIComponent(msg)}`, '_blank');
    closeModal();
  };

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Events />
      <Calendar />
      <Packages openBooking={openBooking} />
      <Booking />
      <Footer />

      {/* Modal */}
      <div className={`modal-overlay ${modalOpen ? 'active' : ''}`} onClick={(e) => { if (e.target.classList.contains('modal-overlay')) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-title">Book <span className="modal-pkg-name">{selectedPkg}</span></div>
          <p style={{ color: 'var(--muted)', fontSize: '.88rem', marginBottom: '1.5rem' }}>Your enquiry will be sent directly to Mudar Bhai on WhatsApp.</p>
          
          <div className="form-group">
            <label>Your Name</label>
            <input type="text" name="name" placeholder="Full Name" value={modalForm.name} onChange={handleModalChange} />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" name="phone" placeholder="Mobile Number" value={modalForm.phone} onChange={handleModalChange} />
          </div>
          <div className="form-group">
            <label>Event Date</label>
            <input type="date" name="date" value={modalForm.date} onChange={handleModalChange} />
          </div>
          <div className="form-group">
            <label>Event Type</label>
            <select name="event" value={modalForm.event} onChange={handleModalChange}>
              <option>Wedding (Lagan)</option>
              <option>Nikah Ceremony</option>
              <option>Reception</option>
              <option>Birthday Party</option>
              <option>Other</option>
            </select>
          </div>
          <button onClick={sendModalWhatsApp} className="whatsapp-btn" style={{ marginTop: '.5rem' }}>
            <span className="whatsapp-icon">💬</span> Send via WhatsApp
          </button>
        </div>
      </div>
    </>
  );
};

export default App;
