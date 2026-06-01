import React, { useState } from 'react';

const categories = ['All', 'Annadanam', 'Seva', 'Pujas', 'Guru', 'Ashram', 'Events'];
const images = [
  { src: '/images/annadanam/annadanam1.jpg', cat: 'Annadanam', title: 'Community Meal Distribution' },
  { src: '/images/annadanam/annadanam2.jpg', cat: 'Annadanam', title: 'Food Preparation' },
  { src: '/images/annadanam/annadanam3.jpg', cat: 'Annadanam', title: 'Mass Feeding Camp' },
  { src: '/images/annadanam/annadanam4.jpg', cat: 'Annadanam', title: 'Pilgrim Annadanam' },
  { src: '/images/seva/seva1.jpg', cat: 'Seva', title: 'Volunteer Service' },
  { src: '/images/seva/seva2.jpg', cat: 'Seva', title: 'Community Support' },
  { src: '/images/seva/seva3.jpg', cat: 'Seva', title: 'Temple Cleaning' },
  { src: '/images/puja/puja1.jpg', cat: 'Pujas', title: 'Daily Pooja' },
  { src: '/images/puja/puja2.jpg', cat: 'Pujas', title: 'Special Abhishekam' },
  { src: '/images/puja/puja3.jpg', cat: 'Pujas', title: 'Festival Puja' },
  { src: '/images/guru/guru1.jpg', cat: 'Guru', title: 'Guru Puja Setup' },
  { src: '/images/guru/guru2.jpg', cat: 'Guru', title: 'Sacred Portraits' },
  { src: '/images/guru/guru3.jpg', cat: 'Guru', title: 'Ashram Shrine' },
  { src: '/images/ashram/ashram1.jpg', cat: 'Ashram', title: 'Trust Banner' },
  { src: '/images/ashram/ashram2.jpg', cat: 'Ashram', title: 'Ashram Entrance' },
  { src: '/images/gallery/gallery1.jpg', cat: 'Events', title: 'Ashram Activities' },
  { src: '/images/gallery/gallery2.jpg', cat: 'Events', title: 'Devotee Gathering' },
  { src: '/images/gallery/gallery4.jpg', cat: 'Events', title: 'Community Event' },
  { src: '/images/gallery/gallery5.jpg', cat: 'Events', title: 'Spiritual Gathering' },
  { src: '/images/gallery/gallery6.jpg', cat: 'Events', title: 'Annual Function' },
  { src: '/images/gallery/gallery9.jpg', cat: 'Events', title: 'Special Occasion' },
];

const Gallery = () => {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const filtered = active === 'All' ? images : images.filter(img => img.cat === active);

  return (
    <div className="page-enter">
      <section className="page-hero page-hero-gallery">
        <div className="page-hero-overlay"></div>
        <div className="container"><h1>📸 Photo Gallery</h1><p>Capturing Moments of Devotion & Service</p></div>
      </section>
      <section className="section">
        <div className="container">
          <div className="gallery-filters">
            {categories.map(cat => (
              <button key={cat} className={`gallery-filter-btn ${active === cat ? 'filter-active' : ''}`} onClick={() => setActive(cat)}>{cat}</button>
            ))}
          </div>
          <div className="masonry-grid">
            {filtered.map((img, i) => (
              <div key={i} className="masonry-item" onClick={() => setLightbox(img)}>
                <img src={img.src} alt={img.title} loading="lazy" />
                <div className="masonry-overlay"><span className="masonry-cat">{img.cat}</span><span className="masonry-title">{img.title}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {lightbox && (
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
            <img src={lightbox.src} alt={lightbox.title} />
            <div className="lightbox-info"><h3>{lightbox.title}</h3><span>{lightbox.cat}</span></div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Gallery;
