import React from 'react';
import { Link } from 'react-router-dom';

const events = [
  { title: 'Guru Purnima Celebrations', date: 'July 2026', desc: 'Grand celebrations honoring Sri Sadguru Bodhananda Swami with special pujas, bhajans, and Annadanam.', status: 'upcoming' },
  { title: 'Navaratri Festival', date: 'October 2026', desc: 'Nine nights of devotion with special poojas, cultural programs, and community celebrations.', status: 'upcoming' },
  { title: 'Annual Prathishta Dinotsavam', date: 'December 2026', desc: 'Anniversary celebrations of the temple consecration with grand poojas and community feasts.', status: 'upcoming' },
  { title: 'Kaveri Pushkaralu Camp', date: '2015', desc: 'Massive Annadanam camp serving thousands of pilgrims during the sacred Kaveri Pushkaralu.', status: 'past' },
  { title: 'Samadhi Anniversary', date: 'Annual', desc: 'Special prayers and remembrance ceremonies at the holy Samadhi of Sri Sadguru Bodhananda Swami.', status: 'past' },
  { title: 'Maha Shivaratri', date: 'Annual', desc: 'All-night vigil with continuous bhajans, meditation, and special abhishekam.', status: 'past' },
];

const Events = () => (
  <div className="page-enter">
    <section className="page-hero page-hero-events">
      <div className="page-hero-overlay"></div>
      <div className="container"><h1>🎉 Events & Festivals</h1><p>Sacred Celebrations Throughout the Year</p></div>
    </section>
    <section className="section">
      <div className="container">
        <h2 className="section-title">Upcoming Events</h2>
        <div className="section-divider"></div>
        <div className="events-grid">
          {events.filter(e => e.status === 'upcoming').map((e, i) => (
            <div key={i} className="event-card event-upcoming">
              <div className="event-badge">Upcoming</div>
              <h3>{e.title}</h3>
              <div className="event-date">📅 {e.date}</div>
              <p>{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="section" style={{ background: 'var(--background-alt)' }}>
      <div className="container">
        <h2 className="section-title">Previous Events</h2>
        <div className="section-divider"></div>
        <div className="events-grid">
          {events.filter(e => e.status === 'past').map((e, i) => (
            <div key={i} className="event-card">
              <h3>{e.title}</h3>
              <div className="event-date">📅 {e.date}</div>
              <p>{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="section">
      <div className="container">
        <h2 className="section-title">Festival Gallery</h2>
        <div className="section-divider"></div>
        <div className="page-gallery-grid">
          <div className="page-gallery-item"><img src="/images/gallery/gallery3.jpg" alt="Festival" loading="lazy" /></div>
          <div className="page-gallery-item"><img src="/images/gallery/gallery6.jpg" alt="Celebration" loading="lazy" /></div>
          <div className="page-gallery-item"><img src="/images/gallery/gallery8.jpg" alt="Event" loading="lazy" /></div>
        </div>
      </div>
    </section>
  </div>
);
export default Events;
