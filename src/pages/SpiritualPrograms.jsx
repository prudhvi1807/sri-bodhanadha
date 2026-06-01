import React from 'react';
import { Link } from 'react-router-dom';

const SpiritualPrograms = () => (
  <div className="page-enter">
    <section className="page-hero page-hero-spiritual">
      <div className="page-hero-overlay"></div>
      <div className="container"><h1>🕉 Spiritual Programs</h1><p>Nurturing the Soul Through Divine Practice</p></div>
    </section>
    <section className="section">
      <div className="container">
        <h2 className="section-title">Our Spiritual Programs</h2>
        <div className="section-divider"></div>
        <div className="activity-grid">
          <div className="activity-card"><div className="activity-icon">🎵</div><h3>Bhajans</h3><p>Regular devotional singing sessions where devotees come together to praise the divine through sacred hymns and kirtans.</p></div>
          <div className="activity-card"><div className="activity-icon">📖</div><h3>Satsangs</h3><p>Spiritual gatherings featuring teachings, discussions, and guidance on the path of self-realization and divine knowledge.</p></div>
          <div className="activity-card"><div className="activity-icon">🧘</div><h3>Meditation</h3><p>Guided meditation sessions to help seekers find inner peace, clarity, and a deeper connection with the divine.</p></div>
          <div className="activity-card"><div className="activity-icon">🕉</div><h3>Spiritual Discourses</h3><p>Teachings on Vedanta, Bhagavad Gita, and other sacred texts by learned scholars and spiritual leaders.</p></div>
        </div>
      </div>
    </section>
    <section className="section" style={{ background: 'var(--background-alt)' }}>
      <div className="container">
        <h2 className="section-title">Program Gallery</h2>
        <div className="section-divider"></div>
        <div className="page-gallery-grid">
          <div className="page-gallery-item"><img src="/images/puja/puja1.jpg" alt="Puja" loading="lazy" /></div>
          <div className="page-gallery-item"><img src="/images/puja/puja2.jpg" alt="Satsang" loading="lazy" /></div>
          <div className="page-gallery-item"><img src="/images/puja/puja3.jpg" alt="Bhajan" loading="lazy" /></div>
        </div>
      </div>
    </section>
    <section className="section donate-cta-section">
      <div className="container"><div className="donate-cta-card"><div className="donate-cta-content"><h2>🕉 Participate in Our Programs</h2><p>Join us for daily spiritual programs at the ashram. All are welcome.</p><Link to="/contact" className="btn btn-primary">Contact Us →</Link></div></div></div>
    </section>
  </div>
);
export default SpiritualPrograms;
