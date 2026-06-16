import React from 'react';
import { Link } from 'react-router-dom';

const GuruParampara = () => (
  <div className="page-enter">
    <section className="page-hero page-hero-guru">
      <div className="page-hero-overlay"></div>
      <div className="container"><h1>🙏 Guru
        Sri Sadguru Bodhananda</h1><p>The Divine Spiritual Lineage</p></div>
    </section>
    <section className="section">
      <div className="container">
        <div className="guru-main">
          <div className="guru-image-section">
            <img src="https://res.cloudinary.com/dxtdv6etl/image/upload/v1780313753/WhatsApp_Image_2026-06-01_at_14.02.53_iaqhnp.jpg" alt="Sri Sadguru Bodhananda Swami" className="guru-portrait" loading="lazy" />
          </div>
          <div className="guru-info">
            <h2>Sri Sadguru Bodhananda Swami</h2>
            <div className="section-divider" style={{ margin: '1rem 0 2rem' }}></div>
            <p>Sri Sadguru Bodhananda Swami is the revered spiritual guide and founder of our ashram. His teachings emphasize the path of devotion, selfless service, and spiritual awakening.</p>
            <p>Through his divine grace, the ashram has become a beacon of hope, compassion, and spiritual enlightenment in the community.</p>
            <div className="guru-quote">"సేవా ధర్మో సదా జయతి — Service is the highest Dharma. Serve the hungry, serve the poor, serve all creation, and you serve God."</div>
            <div className="guru-teachings">
              <h3>Core Teachings</h3>
              <ul>
                <li>🕉 Devotion to the Divine as the foundation of life</li>
                <li>🍚 Annadanam as the highest form of charity</li>
                <li>🤝 Selfless service to humanity</li>
                <li>🧘 Meditation and inner transformation</li>
                <li>📖 Study of sacred scriptures</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section" style={{ background: 'var(--background-alt)' }}>
      <div className="container">
        <h2 className="section-title">Guru Gallery</h2>
        <div className="section-divider"></div>
        <div className="page-gallery-grid">
          <div className="page-gallery-item"><img src="/images/guru/guru1.jpg" alt="Guru 1" loading="lazy" /></div>
          <div className="page-gallery-item"><img src="/images/guru/guru2.jpg" alt="Guru 2" loading="lazy" /></div>
          <div className="page-gallery-item"><img src="/images/guru/guru3.jpg" alt="Guru 3" loading="lazy" /></div>
        </div>
      </div>
    </section>
  </div>
);
export default GuruParampara;
