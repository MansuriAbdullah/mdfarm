import React, { useState, useEffect } from 'react';

const festivals = {
  "2025-01-01": [{n:"New Year's Day",t:"national"}],
  "2025-01-13": [{n:"Lohri",t:"sikh"}],
  "2025-01-14": [{n:"Makar Sankranti / Uttarayan",t:"hindu"}, {n:"Pongal",t:"hindu"}],
  "2025-01-26": [{n:"Republic Day",t:"national"}],
  "2025-02-02": [{n:"Vasant Panchami",t:"hindu"}],
  "2025-02-12": [{n:"Maha Shivratri",t:"hindu"}],
  "2025-02-25": [{n:"Eid Milad-un-Nabi",t:"muslim"}],
  "2025-03-13": [{n:"Holi",t:"hindu"}],
  "2025-03-14": [{n:"Dhulandi (Holi)",t:"hindu"}],
  "2025-03-30": [{n:"Ram Navami",t:"hindu"}],
  "2025-04-06": [{n:"Mahavir Jayanti",t:"jain"}],
  "2025-04-13": [{n:"Baisakhi",t:"sikh"}],
  "2025-04-14": [{n:"Dr Ambedkar Jayanti",t:"national"}],
  "2025-04-18": [{n:"Good Friday",t:"christian"}],
  "2025-04-20": [{n:"Easter Sunday",t:"christian"}],
  "2025-05-12": [{n:"Eid ul-Fitr (approx)",t:"muslim"}],
  "2025-05-23": [{n:"Buddha Purnima",t:"hindu"}],
  "2025-06-07": [{n:"Eid al-Adha (approx)",t:"muslim"}],
  "2025-07-06": [{n:"Guru Purnima",t:"hindu"}],
  "2025-07-27": [{n:"Muharram",t:"muslim"}],
  "2025-08-09": [{n:"Nag Panchami",t:"hindu"}],
  "2025-08-15": [{n:"Independence Day",t:"national"}],
  "2025-08-16": [{n:"Janmashtami",t:"hindu"}],
  "2025-08-27": [{n:"Ganesh Chaturthi",t:"hindu"}],
  "2025-09-05": [{n:"Onam",t:"hindu"}],
  "2025-09-07": [{n:"Eid-e-Milad (approx)",t:"muslim"}],
  "2025-10-01": [{n:"Navratri Begins",t:"hindu"}],
  "2025-10-02": [{n:"Gandhi Jayanti",t:"national"}],
  "2025-10-10": [{n:"Dussehra/Vijaya Dashami",t:"hindu"}],
  "2025-10-20": [{n:"Diwali",t:"hindu"}],
  "2025-10-22": [{n:"Bhai Dooj",t:"hindu"}],
  "2025-10-26": [{n:"Paryushana / Paryushan",t:"jain"}],
  "2025-11-05": [{n:"Chhath Puja",t:"hindu"}],
  "2025-11-10": [{n:"Diwali Parab",t:"hindu"}],
  "2025-11-14": [{n:"Children's Day",t:"national"}],
  "2025-11-15": [{n:"Guru Nanak Jayanti",t:"sikh"}],
  "2025-12-25": [{n:"Christmas",t:"christian"}],
  "2025-12-31": [{n:"New Year's Eve",t:"national"}],
  // 2026
  "2026-01-01": [{n:"New Year's Day",t:"national"}],
  "2026-01-14": [{n:"Makar Sankranti",t:"hindu"}],
  "2026-01-26": [{n:"Republic Day",t:"national"}],
  "2026-03-02": [{n:"Maha Shivratri",t:"hindu"}],
  "2026-03-03": [{n:"Holi",t:"hindu"}],
  "2026-03-20": [{n:"Ram Navami",t:"hindu"}],
  "2026-04-02": [{n:"Eid ul-Fitr",t:"muslim"}],
  "2026-04-03": [{n:"Good Friday",t:"christian"}],
  "2026-04-05": [{n:"Easter Sunday",t:"christian"}],
  "2026-04-14": [{n:"Baisakhi",t:"sikh"}, {n:"Dr Ambedkar Jayanti",t:"national"}],
  "2026-06-09": [{n:"Eid al-Adha",t:"muslim"}],
  "2026-08-15": [{n:"Independence Day",t:"national"}],
  "2026-10-02": [{n:"Gandhi Jayanti",t:"national"}],
  "2026-10-19": [{n:"Diwali",t:"hindu"}],
  "2026-12-25": [{n:"Christmas",t:"christian"}]
};

const weddingMonths = [10,11,12,1,2];
const typeClass = {hindu:'hindu-dot',muslim:'muslim-dot',sikh:'sikh-dot',christian:'christian-dot',national:'national-dot',jain:'jain-dot',wedding:'wedding-dot'};
const colors = {hindu:'#ff8c00',muslim:'#008060',sikh:'#1e64c8',christian:'#9632c8',national:'#ff6400',jain:'#32b478'};

const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const dateKey = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();
  const today = new Date();
  const isWeddingSeason = weddingMonths.includes(month + 1);

  const monthFests = [];
  for(let d=1; d<=daysInMonth; d++){
    const k = dateKey(year, month, d);
    if(festivals[k]) festivals[k].forEach(f => monthFests.push({...f, d}));
  }

  const quickBook = (dateStr, festName) => {
    const dInput = document.querySelector('input[name="date"]');
    if(dInput) {
      dInput.value = dateStr;
      // trigger change event for react state if needed, but since it's just a ref in a real app it'd be handled differently. 
      // For this simple setup, we can dispatch event.
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
      nativeInputValueSetter.call(dInput, dateStr);
      const event = new Event('input', { bubbles: true });
      dInput.dispatchEvent(event);
    }
    
    document.getElementById('booking').scrollIntoView({behavior:'smooth'});
    
    const notesInput = document.querySelector('textarea[name="notes"]');
    if(festName && notesInput) {
      const v = `Event on: ${festName}. `;
      const nativeTextSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
      nativeTextSetter.call(notesInput, v);
      const ev = new Event('input', { bubbles: true });
      notesInput.dispatchEvent(ev);
    }
  };

  return (
    <section id="calendar" className="calendar-section animate-in visible">
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="section-label">Festival & Booking Calendar</div>
        <h2 className="section-title">Plan Around Every <em>Festival</em></h2>
        <p className="section-sub" style={{ marginBottom: '2rem' }}>Check all major religious and national festivals to plan your ideal booking date. Click any date to enquire.</p>

        <div className="cal-legend">
          <div className="leg-item"><div className="leg-dot" style={{ background: '#ff8c00' }}></div>Hindu</div>
          <div className="leg-item"><div className="leg-dot" style={{ background: '#008060' }}></div>Islamic</div>
          <div className="leg-item"><div className="leg-dot" style={{ background: '#1e64c8' }}></div>Sikh</div>
          <div className="leg-item"><div className="leg-dot" style={{ background: '#9632c8' }}></div>Christian</div>
          <div className="leg-item"><div className="leg-dot" style={{ background: '#32b478' }}></div>Jain</div>
          <div className="leg-item"><div className="leg-dot" style={{ background: '#ff6400' }}></div>National</div>
          <div className="leg-item"><div className="leg-dot" style={{ background: 'var(--gold)' }}></div>Wedding Season</div>
        </div>

        <div style={{ marginTop: '1.5rem' }}>
          <div className="cal-header">
            <div className="cal-nav">
              <button className="cal-btn" onClick={handlePrevMonth}>&#8249;</button>
              <div className="cal-month">{`${monthNames[month]} ${year}`}</div>
              <button className="cal-btn" onClick={handleNextMonth}>&#8250;</button>
            </div>
            <div className="month-festivals">
              {monthFests.slice(0, 8).map((f, i) => (
                <div key={i} className="mf-pill">
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: colors[f.t] || '#888', display: 'inline-block', flexShrink: 0 }}></span>
                  <span style={{ fontSize: '.75rem', color: 'var(--muted)' }}>{f.d} – {f.n}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="cal-grid">
            {days.map(d => <div key={d} className="cal-day-label">{d}</div>)}
          </div>
          
          <div className="cal-grid" style={{ marginTop: '4px' }}>
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`prev-${i}`} className="cal-cell other-month">
                <span className="date-num">{daysInPrev - firstDay + 1 + i}</span>
              </div>
            ))}
            
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const d = i + 1;
              const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === d;
              const k = dateKey(year, month, d);
              const fests = festivals[k] || [];
              
              return (
                <div key={`curr-${d}`} className={`cal-cell ${isToday ? 'today' : ''}`} onClick={(e) => {
                  if(e.target.classList.contains('cal-cell') || e.target.classList.contains('date-num')) {
                    quickBook(k, '');
                  }
                }}>
                  <span className="date-num">{d}</span>
                  {fests.map((f, idx) => (
                    <div key={idx} className={`festival-dot ${typeClass[f.t] || 'national-dot'}`} title={f.n} onClick={(e) => { e.stopPropagation(); quickBook(k, f.n); }}>
                      {f.n}
                      <div className="cal-tooltip">{f.n}</div>
                    </div>
                  ))}
                  {isWeddingSeason && (
                    <div className="festival-dot wedding-dot" onClick={(e) => { e.stopPropagation(); quickBook(k, 'Wedding Season'); }}>
                      ✦ Wedding Season
                    </div>
                  )}
                </div>
              );
            })}
            
            {Array.from({ length: 42 - (firstDay + daysInMonth) }).map((_, i) => (
              <div key={`next-${i}`} className="cal-cell other-month">
                <span className="date-num">{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calendar;
