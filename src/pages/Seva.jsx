import React from 'react';
import { Link } from 'react-router-dom';

const Seva = () => (
  <div className="page-enter">
    <section className="page-hero page-hero-seva">
      <div className="page-hero-overlay"></div>
      <div className="container"><h1>🤝 Seva Activities</h1><p>Selfless Service is the Path to the Divine</p></div>
    </section>
    <section className="section">
      <div className="container">
        <h2 className="section-title">Our Seva Programs</h2>
        <div className="section-divider"></div>
        <div className="activity-grid">
          <div className="activity-card"><div className="activity-icon">🏛</div><h3>Temple Service</h3><p>Daily maintenance, cleaning, and decoration of the temple and ashram premises by dedicated volunteers.</p></div>
          <div className="activity-card"><div className="activity-icon">👥</div><h3>Community Service</h3><p>Organizing community welfare programs, helping the underprivileged, and supporting local development.</p></div>
          <div className="activity-card"><div className="activity-icon">📚</div><h3>Educational Support</h3><p>Supporting education for children from economically weaker sections of the community.</p></div>
          <div className="activity-card"><div className="activity-icon">💊</div><h3>Health Camps</h3><p>Periodic health check-up camps and medical assistance for devotees and community members.</p></div>
        </div>
      </div>
    </section>
    <section className="section" style={{ background: 'var(--background-alt)' }}>
      <div className="container">
        <h2 className="section-title">Seva Gallery</h2>
        <div className="section-divider"></div>
        <div className="page-gallery-grid">
          <div className="page-gallery-item"><img src="/images/seva/seva1.jpg" alt="Seva 1" loading="lazy" /></div>
          <div className="page-gallery-item"><img src="/images/seva/seva2.jpg" alt="Seva 2" loading="lazy" /></div>
          <div className="page-gallery-item"><img src="/images/seva/seva3.jpg" alt="Seva 3" loading="lazy" /></div>
        </div>
      </div>
    </section>
    <section className="section donate-cta-section">
      <div className="container"><div className="donate-cta-card"><div className="donate-cta-content"><h2>🤝 Join Our Seva</h2><p>Volunteer your time or donate to support our community service initiatives.</p><Link to="/contact" className="btn btn-primary">Get Involved →</Link></div></div></div>
    </section>
  </div>
);
export default Seva;
