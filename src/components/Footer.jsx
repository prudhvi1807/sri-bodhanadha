import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top-border"></div>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo" style={{ color: 'white', marginBottom: '1.5rem' }}>
              <div className="logo-icon" style={{ width: '36px', height: '36px', fontSize: '1.25rem' }}>🕉</div>
              <div className="logo-text">
                <span className="logo-telugu">పరమార్థ సాధన</span>
                <span className="logo-english" style={{ color: '#94A3B8' }}>Bodhananda Trust</span>
              </div>
            </div>
            <p style={{ color: '#94A3B8', marginBottom: '1.5rem', lineHeight: '1.8' }}>
              A sanctuary for spiritual growth, devotion, community service, and daily Annadanam. Serving humanity through the blessings of Sri Sadguru Bodhananda Swami.
            </p>
            <p style={{ color: 'var(--gold)', fontWeight: '600', fontStyle: 'italic' }}>
              "సేవా ధర్మో సదా జయతి" — Service is the highest Dharma
            </p>
          </div>

          <div>
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/about">About Ashram</Link></li>
              <li><Link to="/annadanam">Annadanam</Link></li>
              <li><Link to="/seva">Seva Activities</Link></li>
              <li><Link to="/spiritual-programs">Spiritual Programs</Link></li>
              <li><Link to="/guru-parampara">Guru Parampara</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/donations">Donate</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Contact Us</h4>
            <ul className="footer-links footer-contact-list">
              <li>📍 Main Road, Ambarupeta, Nandigama Mandalam, Krishna District, Andhra Pradesh - 521185</li>
              <li>📞 +91 93912 64337</li>
              <li>🕉 Regd. No. 233/2006</li>
            </ul>
            <div className="footer-trust-badge">
              <span>Registered Charitable Trust</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sri Sadguru Bodhananda Swami Charitable Trust. All Rights Reserved.</p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>🙏 సర్వే జనాః సుఖినో భవంతు — May all beings be happy</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
