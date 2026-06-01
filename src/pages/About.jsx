import React from 'react';
import { Link } from 'react-router-dom';

const About = () => (
  <div className="page-enter">
    <section className="page-hero page-hero-about">
      <div className="page-hero-overlay"></div>
      <div className="container">
        <h1>About The Ashram</h1>
        <p>A Legacy of Devotion, Service & Spiritual Awakening</p>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="about-intro-grid">
          <div>
            <div className="om-decoration" style={{ textAlign: 'left' }}>🕉</div>
            <h2 style={{ marginBottom: '1.5rem' }}>Sri Sadguru Bodhananda Swami Charitable Trust</h2>
            <p style={{ marginBottom: '1rem' }}>Established in 2006 under Registration No. 233/2006, the Trust is located in Ambarupeta, Nandigama Mandalam, Krishna District, Andhra Pradesh - 521185.</p>
            <p style={{ marginBottom: '1rem' }}>Founded under the divine guidance of Sri Sadguru Bodhananda Swami, our ashram has been a center for spiritual practice, community service, and Annadanam for nearly two decades.</p>
            <p style={{ marginBottom: '2rem' }}>The ashram provides a peaceful environment for meditation, spiritual discourses, daily poojas, and serves as a hub for organizing large-scale community welfare programs.</p>

            <div className="about-values">
              <div className="about-value"><span>🙏</span> Daily Poojas & Rituals</div>
              <div className="about-value"><span>🍚</span> Daily Annadanam</div>
              <div className="about-value"><span>📖</span> Spiritual Discourses</div>
              <div className="about-value"><span>🤝</span> Community Welfare</div>
              <div className="about-value"><span>🏛</span> Temple Maintenance</div>
              <div className="about-value"><span>🎉</span> Festival Celebrations</div>
            </div>
          </div>
          <div>
            <img src="/images/ashram/ashram1.jpg" alt="Ashram" className="about-image" loading="lazy" />
          </div>
        </div>
      </div>
    </section>

    <section className="section" style={{ background: 'var(--background-alt)' }}>
      <div className="container">
        <h2 className="section-title">Our Mission & Vision</h2>
        <div className="section-divider"></div>
        <div className="mission-vision-grid">
          <div className="mv-card">
            <h3>🎯 Mission</h3>
            <p>To serve humanity through spiritual guidance, daily Annadanam, and community welfare programs inspired by the teachings of Sri Sadguru Bodhananda Swami.</p>
          </div>
          <div className="mv-card">
            <h3>🌟 Vision</h3>
            <p>To create a world of peace and harmony where every individual has access to spiritual knowledge, food, and community support through selfless service.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <h2 className="section-title">Ashram Journey Timeline</h2>
        <div className="section-divider"></div>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h4>2006</h4>
              <p>Trust officially registered as Sri Sadguru Bodhananda Swami Charitable Trust (Regd. No. 233/2006)</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h4>2008</h4>
              <p>Daily Annadanam program launched, serving meals to devotees and underprivileged</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h4>2012</h4>
              <p>Ashram infrastructure expanded with new prayer hall and community spaces</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h4>2015</h4>
              <p>Major Kaveri Pushkaralu Annadanam camp — served thousands of pilgrims</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h4>Present</h4>
              <p>Continuing to serve through daily Annadanam, spiritual programs, and community welfare activities</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section donate-cta-section">
      <div className="container">
        <div className="donate-cta-card">
          <div className="donate-cta-content">
            <h2>🙏 Support The Ashram</h2>
            <p>Help us continue our mission of service. Your support enables daily Annadanam and spiritual programs.</p>
            <Link to="/donations" className="btn btn-primary">Donate Now →</Link>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default About;
