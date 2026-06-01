import React from 'react';

const Donations = () => (
  <div className="page-enter">
    <section className="page-hero page-hero-donate">
      <div className="page-hero-overlay"></div>
      <div className="container"><h1>🙏 Donate</h1><p>Your Generosity Fuels Our Mission of Service</p></div>
    </section>
    <section className="section">
      <div className="container">
        <h2 className="section-title">Support Our Causes</h2>
        <div className="section-divider"></div>
        <div className="donate-categories">
          <div className="donate-cat-card"><div className="donate-cat-icon">🍚</div><h3>Annadanam</h3><p>₹500 feeds 50 people</p></div>
          <div className="donate-cat-card"><div className="donate-cat-icon">🏛</div><h3>Temple Development</h3><p>Help build & maintain</p></div>
          <div className="donate-cat-card"><div className="donate-cat-icon">🔧</div><h3>Ashram Maintenance</h3><p>Daily upkeep & care</p></div>
          <div className="donate-cat-card"><div className="donate-cat-icon">🎉</div><h3>Festival Programs</h3><p>Sponsor celebrations</p></div>
          <div className="donate-cat-card"><div className="donate-cat-icon">🤝</div><h3>Community Welfare</h3><p>Support the needy</p></div>
          <div className="donate-cat-card"><div className="donate-cat-icon">📚</div><h3>Education Support</h3><p>Empower through learning</p></div>
        </div>
      </div>
    </section>
    <section className="section" style={{ background: 'var(--background-alt)' }}>
      <div className="container">
        <div className="donate-card">
          <div className="donate-info">
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--primary)' }}>Scan & Pay</h3>
            <p style={{ marginBottom: '2rem' }}>Your generous donations help us maintain the ashram, organize daily Annadanam, and support community services. Every contribution helps us serve devotees better.</p>
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ fontWeight: '600', color: 'var(--text-muted)' }}>MERCHANT NAME:</p>
              <p style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--secondary)' }}>SRI SADGURU BODHANANDA SWAMY</p>
            </div>
            <div className="upi-details">
              <p style={{ fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>UPI ID:</p>
              <div className="upi-id">9848380189@SBI</div>
            </div>
            <p style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Supported by BHIM, SBI Pay, and all major UPI apps.</p>
          </div>
          <div className="qr-container">
            <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="Scan to Donate" className="qr-image" />
            <h4 style={{ color: 'var(--primary)', fontSize: '1.5rem', fontWeight: 'bold' }}>SCAN & PAY</h4>
            <p style={{ marginTop: '1rem', textAlign: 'center', color: 'var(--text-muted)' }}>Use any UPI app to scan.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="section impact-stats-section">
      <div className="container">
        <h2 className="section-title" style={{ color: 'white' }}>Your Impact</h2>
        <div className="section-divider"></div>
        <div className="impact-grid">
          <div className="impact-card"><span className="impact-num">1,00,000+</span><span>Meals Served</span></div>
          <div className="impact-card"><span className="impact-num">10,000+</span><span>Devotees Supported</span></div>
          <div className="impact-card"><span className="impact-num">500+</span><span>Events Conducted</span></div>
          <div className="impact-card"><span className="impact-num">18+</span><span>Years of Service</span></div>
        </div>
      </div>
    </section>
  </div>
);
export default Donations;
