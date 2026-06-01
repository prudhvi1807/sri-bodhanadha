import React from 'react';
import { Link } from 'react-router-dom';

const Annadanam = () => (
  <div className="page-enter">
    <section className="page-hero page-hero-annadanam">
      <div className="page-hero-overlay"></div>
      <div className="container">
        <h1>🍚 Annadanam</h1>
        <p>Feeding the Hungry — The Greatest Act of Devotion</p>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="om-decoration">🙏</div>
        <h2 className="section-title">The Sacred Act of Annadanam</h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">"అన్నదానం మహాదానం" — Food Donation is the Greatest Donation</p>
        <div className="annadanam-intro">
          <p>In the spiritual tradition, Annadanam is considered the highest form of charity. Our Trust serves freshly prepared, nutritious meals to hundreds of devotees, pilgrims, and the needy every single day.</p>
          <p>During sacred events like Kaveri Pushkaralu, our volunteers organize massive camps serving thousands of pilgrims with love and devotion.</p>
        </div>
      </div>
    </section>

    <section className="section" style={{ background: 'var(--background-alt)' }}>
      <div className="container">
        <h2 className="section-title">Daily Activities</h2>
        <div className="section-divider"></div>
        <div className="activity-grid">
          <div className="activity-card">
            <div className="activity-icon">🌅</div>
            <h3>Morning Preparation</h3>
            <p>Volunteers begin cooking fresh meals early in the morning using quality ingredients prepared with devotion.</p>
          </div>
          <div className="activity-card">
            <div className="activity-icon">🍲</div>
            <h3>Food Preparation</h3>
            <p>Traditional recipes including rice, dal, sambar, vegetables, and curd are prepared in large quantities with love.</p>
          </div>
          <div className="activity-card">
            <div className="activity-icon">🙏</div>
            <h3>Prasadam Distribution</h3>
            <p>Meals are served as prasadam to all visitors regardless of caste, creed, or economic status.</p>
          </div>
          <div className="activity-card">
            <div className="activity-icon">🤝</div>
            <h3>Volunteer Service</h3>
            <p>Dedicated volunteers from the community contribute their time and effort to make Annadanam possible every day.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <h2 className="section-title">Annadanam Gallery</h2>
        <div className="section-divider"></div>
        <div className="page-gallery-grid">
          <div className="page-gallery-item"><img src="/images/annadanam/annadanam1.jpg" alt="Annadanam 1" loading="lazy" /></div>
          <div className="page-gallery-item"><img src="/images/annadanam/annadanam2.jpg" alt="Annadanam 2" loading="lazy" /></div>
          <div className="page-gallery-item"><img src="/images/annadanam/annadanam3.jpg" alt="Annadanam 3" loading="lazy" /></div>
          <div className="page-gallery-item"><img src="/images/annadanam/annadanam4.jpg" alt="Annadanam 4" loading="lazy" /></div>
        </div>
      </div>
    </section>

    <section className="section impact-stats-section">
      <div className="container">
        <h2 className="section-title" style={{ color: 'white' }}>Our Impact</h2>
        <div className="section-divider"></div>
        <div className="impact-grid">
          <div className="impact-card"><span className="impact-num">1,00,000+</span><span>Meals Served</span></div>
          <div className="impact-card"><span className="impact-num">365</span><span>Days a Year</span></div>
          <div className="impact-card"><span className="impact-num">500+</span><span>Daily Servings</span></div>
          <div className="impact-card"><span className="impact-num">100+</span><span>Volunteers</span></div>
        </div>
      </div>
    </section>

    <section className="section donate-cta-section">
      <div className="container">
        <div className="donate-cta-card">
          <div className="donate-cta-content">
            <h2>🍚 Support Daily Annadanam</h2>
            <p>Your donation of ₹500 can feed 50 people. Help us continue this sacred service.</p>
            <Link to="/donations" className="btn btn-primary">Donate for Annadanam →</Link>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Annadanam;
