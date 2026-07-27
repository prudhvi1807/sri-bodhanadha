import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const EventModal = ({ events, currentIndex, onClose, onSelectIndex }) => {
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [animating, setAnimating] = useState(false);

  const currentEvent = events[currentIndex];

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setAnimating(true);
    setTimeout(() => {
      onSelectIndex((currentIndex - 1 + events.length) % events.length);
      setAnimating(false);
    }, 150);
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setAnimating(true);
    setTimeout(() => {
      onSelectIndex((currentIndex + 1) % events.length);
      setAnimating(false);
    }, 150);
  };

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    const originalStyle = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalStyle || 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex]);

  // Touch swipe handling
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  if (!currentEvent) return null;

  return createPortal(
    <div
      className="event-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={currentEvent.title}
    >
      <div className="event-modal-wrapper" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          className="event-modal-close-btn"
          onClick={onClose}
          aria-label="Close poster popup"
        >
          ✕
        </button>

        {/* Previous Button */}
        <button
          className="event-modal-nav-btn event-modal-prev-btn"
          onClick={handlePrev}
          aria-label="Previous poster"
        >
          ‹
        </button>

        {/* Main Content Area */}
        <div
          className={`event-modal-content ${animating ? 'event-modal-fade' : ''}`}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div className="event-modal-img-container">
            <img
              src={currentEvent.image}
              alt={currentEvent.title}
              className="event-modal-img"
            />
          </div>

          <div className="event-modal-info">
            <div className="event-modal-header-line">
              <span className="event-modal-badge">{currentEvent.badge || 'Upcoming'}</span>
              <span className="event-modal-counter">
                {currentIndex + 1} / {events.length}
              </span>
            </div>
            <h3 className="event-modal-title">{currentEvent.title}</h3>
            <p className="event-modal-date">📅 {currentEvent.date}</p>
            <p className="event-modal-desc">{currentEvent.description}</p>
          </div>
        </div>

        {/* Next Button */}
        <button
          className="event-modal-nav-btn event-modal-next-btn"
          onClick={handleNext}
          aria-label="Next poster"
        >
          ›
        </button>
      </div>
    </div>,
    document.body
  );
};

export default EventModal;
