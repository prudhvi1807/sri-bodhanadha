import React from 'react';

const EventCard = ({ event, onClick }) => {
  return (
    <div
      className="event-card event-upcoming event-poster-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View poster for ${event.title}`}
    >
      <div className="poster-img-container">
        <span className="event-badge">{event.badge || 'Upcoming'}</span>
        <img
          src={event.image}
          alt={event.title}
          className="event-poster-img"
          loading="lazy"
        />
        <div className="poster-hover-overlay">
          <span>🔍 View Full Poster</span>
        </div>
      </div>
      <div className="event-card-body">
        <h3>{event.title}</h3>
        <div className="event-date">📅 {event.date}</div>
        <p>{event.description}</p>
      </div>
    </div>
  );
};

export default EventCard;
