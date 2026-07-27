import React, { useState } from 'react';
import { eventsData } from '../data/eventsData';
import EventCard from '../components/EventCard';
import EventModal from '../components/EventModal';


const pastEvents = [
  { title: 'Kaveri Pushkaralu Camp', date: '2015', desc: 'Massive Annadanam camp serving thousands of pilgrims during the sacred Kaveri Pushkaralu.' },
  { title: 'Samadhi Anniversary', date: 'Annual', desc: 'Special prayers and remembrance ceremonies at the holy Samadhi of Sri Sadguru Bodhananda Swami.' },
  { title: 'Maha Shivaratri', date: 'Annual', desc: 'All-night vigil with continuous bhajans, meditation, and special abhishekam.' }
];

const Events = () => {
  const [selectedEventIndex, setSelectedEventIndex] = useState(null);

  return (
    <div className="page-enter">
      <section className="page-hero page-hero-events">
        <div className="page-hero-overlay"></div>
        <div className="container">
          <h1>🎉 Events & Festivals</h1>
          <p>Sacred Celebrations Throughout the Year</p>
        </div>
      </section>

      {/* Upcoming Events Grid */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Upcoming Events</h2>
          <div className="section-divider"></div>
          <div className="events-grid upcoming-events-grid">
            {eventsData.map((e, i) => (
              <EventCard
                key={e.id}
                event={e}
                onClick={() => setSelectedEventIndex(i)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Previous Events Section */}
      <section className="section" style={{ background: 'var(--background-alt)' }}>
        <div className="container">
          <h2 className="section-title">Previous Events</h2>
          <div className="section-divider"></div>
          <div className="events-grid">
            {pastEvents.map((e, i) => (
              <div key={i} className="event-card">
                <h3>{e.title}</h3>
                <div className="event-date">📅 {e.date}</div>
                <p>{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Festival Gallery */}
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

      {/* Lightbox Modal */}
      {selectedEventIndex !== null && (
        <EventModal
          events={eventsData}
          currentIndex={selectedEventIndex}
          onClose={() => setSelectedEventIndex(null)}
          onSelectIndex={(index) => setSelectedEventIndex(index)}
        />
      )}
    </div>
  );
};

export default Events;
