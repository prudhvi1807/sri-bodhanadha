import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { eventsData } from '../data/eventsData';
import EventCard from '../components/EventCard';
import EventModal from '../components/EventModal';


const Home = () => {
  const [selectedEventIndex, setSelectedEventIndex] = useState(0);


  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-container">
          <div className="hero-content animate-fade-in">
            <div className="hero-badge">🙏 Sri Sadguru Bodhananda Swami Charitable Trust</div>
            <h1 className="hero-title">Sri Sadguru Bodhananda Swamy Charitable Trust</h1>
            <p className="hero-subtitle">A spiritual sanctuary in Ambarupeta, dedicated to Annadanam, Seva, and the path of divine practice since 2004.</p>
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-number">21+</span>
                <span className="hero-stat-label">Years of Service</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-number">5L+</span>
                <span className="hero-stat-label">Meals Served</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-number">500+</span>
                <span className="hero-stat-label">Events Organized</span>
              </div>
            </div>
            <div className="flex gap-4 mt-4 hero-buttons">
              <Link to="/donations" className="btn btn-primary">🙏 Donate Now</Link>
              <Link to="/about" className="btn btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}>Learn More</Link>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img
              src="https://res.cloudinary.com/dxtdv6etl/image/upload/v1780313753/WhatsApp_Image_2026-06-01_at_14.02.53_iaqhnp.jpg"
              alt="Sri Bodhananda Ashram"
              className="hero-foreground-img"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 12A Registration Compliance Section */}
      <section className="compliance-section">
        <div className="container">
          <div className="compliance-badge animate-fade-in">
            <span className="compliance-icon">✓</span>
            <div className="compliance-info">
              <span className="compliance-title">12A Registered Charitable Trust</span>
              <span className="compliance-subtitle">
                12A Registration Number: <strong>AAKTS9524M24HY01</strong>
              </span>
              <span className="compliance-law">
                Registered under Section 12AB(1)(b) of the Income Tax Act, 1961.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="section welcome-section">
        <div className="container">
          <div className="om-decoration">🕉</div>
          <h2 className="section-title">Welcome to Our Ashram</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">A Place of Peace, Devotion & Service</p>

          <div className="welcome-grid">
            <div className="welcome-text">
              <h3>About Sri Sadguru Bodhananda Swami Charitable Trust</h3>
              <p>
                Established in 2006 (Regd. No. 233/2006), our Trust is located in the serene surroundings of Ambarupeta, Nandigama Mandalam, Krishna District, Andhra Pradesh. We are dedicated to serving humanity through spiritual guidance, daily Annadanam (free food distribution), and community welfare activities.
              </p>
              <p>
                Under the divine blessings of Sri Sadguru Bodhananda Swami, the Trust has been a beacon of spiritual enlightenment and selfless service for nearly two decades.
              </p>
              <div className="welcome-features">
                <div className="welcome-feature">
                  <span className="feature-icon-sm">🍚</span>
                  <span>Daily Annadanam</span>
                </div>
                <div className="welcome-feature">
                  <span className="feature-icon-sm">🙏</span>
                  <span>Spiritual Programs</span>
                </div>
                <div className="welcome-feature">
                  <span className="feature-icon-sm">🤝</span>
                  <span>Community Service</span>
                </div>
                <div className="welcome-feature">
                  <span className="feature-icon-sm">🕉</span>
                  <span>Daily Poojas</span>
                </div>
              </div>
              <Link to="/about" className="btn btn-gold mt-4">Explore Our Journey →</Link>
            </div>
            <div className="welcome-image">
              <img src="/images/puja/puja1.jpg" alt="Puja at Ashram" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Cards */}
      <section className="section mission-section">
        <div className="container">
          <h2 className="section-title">Our Sacred Mission</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Serving Humanity Through Devotion</p>

          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🍚</div>
              <h3>Annadanam</h3>
              <p>Free food distribution to devotees, pilgrims, and the needy. We believe that feeding the hungry is the highest form of service to God.</p>
              <Link to="/annadanam" className="mission-link">Learn More →</Link>
            </div>
            <div className="mission-card mission-card-highlight">
              <div className="mission-icon">🕉</div>
              <h3>Spiritual Growth</h3>
              <p>Regular bhajans, satsangs, meditation sessions, and spiritual discourses to guide seekers on the path of self-realization.</p>
              <Link to="/spiritual-programs" className="mission-link">Learn More →</Link>
            </div>
            <div className="mission-card">
              <div className="mission-icon">🤝</div>
              <h3>Seva & Charity</h3>
              <p>Community welfare activities including temple maintenance, volunteer programs, and charitable initiatives for the underprivileged.</p>
              <Link to="/seva" className="mission-link">Learn More →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="section upcoming-events-section" style={{ background: 'var(--background-warm)' }}>
        <div className="container">
          <div className="om-decoration">🕉</div>
          <h2 className="section-title">Upcoming Events</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Sacred Celebrations & Mahavratamu Programs</p>

          <div className="events-grid upcoming-events-grid">
            {eventsData.map((event, index) => (
              <EventCard
                key={event.id}
                event={event}
                onClick={() => setSelectedEventIndex(index)}
              />
            ))}
          </div>


          <div className="text-center mt-4" style={{ marginTop: '2.5rem' }}>
            <Link to="/events" className="btn btn-primary">
              View All Events →
            </Link>
          </div>
        </div>
      </section>

      {/* Annadanam Highlight */}
      <section className="section annadanam-highlight">
        <div className="container">
          <div className="annadanam-split">
            <div className="annadanam-images">
              <img src="/images/annadanam/annadanam1.jpg" alt="Annadanam" className="annadanam-img-main" loading="lazy" />
              <div className="annadanam-img-stack">
                <img src="/images/annadanam/annadanam2.jpg" alt="Food Distribution" loading="lazy" />
                <img src="/images/annadanam/annadanam3.jpg" alt="Community Meals" loading="lazy" />
              </div>
            </div>
            <div className="annadanam-content">
              <div className="om-decoration" style={{ textAlign: 'left' }}>🙏</div>
              <h2>Daily Annadanam</h2>
              <div className="section-divider" style={{ margin: '1rem 0 2rem' }}></div>
              <p className="annadanam-quote">"అన్నదానం మహాదానం" — The greatest charity is feeding the hungry</p>
              <p>
                Every day, our Trust serves fresh, nutritious meals to hundreds of devotees, pilgrims, and the underprivileged. During special events like Kaveri Pushkaralu, we organize massive Annadanam camps serving thousands of devotثees.
              </p>
              <div className="annadanam-stats">
                <div className="annadanam-stat">
                  <span className="stat-num">300+</span>
                  <span>Daily Meals</span>
                </div>
                <div className="annadanam-stat">
                  <span className="stat-num">365</span>
                  <span>Days a Year</span>
                </div>
              </div>
              <Link to="/annadanam" className="btn btn-primary mt-4">Support Annadanam →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="section gallery-preview-section">
        <div className="container">
          <h2 className="section-title">Glimpses of Our Seva</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Moments of Devotion & Service</p>

          <div className="gallery-preview-grid">
            <div className="gallery-preview-item gallery-preview-large">
              <img src="/images/gallery/gallery1.jpg" alt="Ashram activities" loading="lazy" />
              <div className="gallery-preview-overlay">
                <span>Ashram Activities</span>
              </div>
            </div>
            <div className="gallery-preview-item">
              <img src="/images/gallery/gallery2.jpg" alt="Puja ceremonies" loading="lazy" />
              <div className="gallery-preview-overlay">
                <span>Sacred Pujas</span>
              </div>
            </div>
            <div className="gallery-preview-item">
              <img src="/images/guru/guru1.jpg" alt="Guru Pooja" loading="lazy" />
              <div className="gallery-preview-overlay">
                <span>Guru Puja</span>
              </div>
            </div>
            <div className="gallery-preview-item">
              <img src="/images/seva/seva1.jpg" alt="Seva" loading="lazy" />
              <div className="gallery-preview-overlay">
                <span>Seva Activities</span>
              </div>
            </div>
            <div className="gallery-preview-item">
              <img src="/images/annadanam/annadanam4.jpg" alt="Annadanam" loading="lazy" />
              <div className="gallery-preview-overlay">
                <span>Annadanam</span>
              </div>
            </div>
          </div>
          <div className="text-center mt-4">
            <Link to="/gallery" className="btn btn-secondary">View Full Gallery →</Link>
          </div>
        </div>
      </section>

      {/* Donation CTA */}
      <section className="section donate-cta-section">
        <div className="container">
          <div className="donate-cta-card">
            <div className="donate-cta-content">
              <h2>🙏 Support Our Sacred Mission</h2>
              <p>Your generous donations help us continue daily Annadanam, maintain the ashram, organize spiritual programs, and serve the community. Every contribution makes a difference.</p>
              <div className="donate-cta-buttons">
                <Link to="/donations" className="btn btn-primary">Donate Now</Link>
                <Link to="/contact" className="btn btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)' }}>Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Modal Lightbox */}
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

export default Home;
