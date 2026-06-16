import React, { useState } from 'react';
import { createPortal } from 'react-dom';

const categories = ['All', 'Annadanam', 'Seva', 'Pujas', 'Guru', 'Ashram', 'Events'];

/* ===== Annadanam Event Albums ===== */
const annadanamAlbums = [
  {
    id: 'kaveri',
    name: 'Kaveri Pushkaralu Annadanam',
    description: 'Food distribution during the sacred Kaveri Pushkaralu pilgrimage event',
    emoji: '🏞️',
    cover: '/gallery/annadanam/kaveri_pushkaralu_01.jpg',
    photos: [
      { src: '/gallery/annadanam/kaveri_pushkaralu_01.jpg', title: 'Kaveri Pushkaralu Seva 1' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_02.jpg', title: 'Kaveri Pushkaralu Seva 2' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_03.jpg', title: 'Kaveri Pushkaralu Seva 3' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_04.jpg', title: 'Kaveri Pushkaralu Seva 4' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_05.jpg', title: 'Kaveri Pushkaralu Seva 5' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_06.jpg', title: 'Kaveri Pushkaralu Seva 6' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_07.jpg', title: 'Kaveri Pushkaralu Seva 7' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_08.jpg', title: 'Kaveri Pushkaralu Seva 8' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_09.jpg', title: 'Kaveri Pushkaralu Seva 9' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_10.jpg', title: 'Kaveri Pushkaralu Seva 10' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_11.jpg', title: 'Kaveri Pushkaralu Seva 11' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_12.jpg', title: 'Kaveri Pushkaralu Seva 12' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_13.jpg', title: 'Kaveri Pushkaralu Seva 13' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_14.jpg', title: 'Kaveri Pushkaralu Seva 14' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_15.jpg', title: 'Kaveri Pushkaralu Seva 15' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_16.jpg', title: 'Kaveri Pushkaralu Seva 16' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_17.jpg', title: 'Kaveri Pushkaralu Seva 17' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_18.jpg', title: 'Kaveri Pushkaralu Seva 18' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_19.jpg', title: 'Kaveri Pushkaralu Seva 19' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_20.jpg', title: 'Kaveri Pushkaralu Seva 20' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_21.jpg', title: 'Kaveri Pushkaralu Seva 21' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_22.jpg', title: 'Kaveri Pushkaralu Seva 22' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_23.jpg', title: 'Kaveri Pushkaralu Seva 23' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_24.jpg', title: 'Kaveri Pushkaralu Seva 24' },
      { src: '/gallery/annadanam/kaveri_pushkaralu_25.jpg', title: 'Kaveri Pushkaralu Seva 25' },
    ],
  },
  {
    id: 'godavari',
    name: 'Godavari Pushkaralu Annadanam',
    description: 'Mass feeding seva during the holy Godavari Pushkaralu festival',
    emoji: '🌊',
    cover: '/gallery/annadanam/godavari_pushkaralu_01.jpg',
    photos: [
      { src: '/gallery/annadanam/godavari_pushkaralu_01.jpg', title: 'Godavari Pushkaralu Seva 1' },
      { src: '/gallery/annadanam/godavari_pushkaralu_02.jpg', title: 'Godavari Pushkaralu Seva 2' },
      { src: '/gallery/annadanam/godavari_pushkaralu_03.jpg', title: 'Godavari Pushkaralu Seva 3' },
      { src: '/gallery/annadanam/godavari_pushkaralu_04.jpg', title: 'Godavari Pushkaralu Seva 4' },
      { src: '/gallery/annadanam/godavari_pushkaralu_05.jpg', title: 'Godavari Pushkaralu Seva 5' },
      { src: '/gallery/annadanam/godavari_pushkaralu_06.jpg', title: 'Godavari Pushkaralu Seva 6' },
      { src: '/gallery/annadanam/godavari_pushkaralu_07.jpg', title: 'Godavari Pushkaralu Seva 7' },
      { src: '/gallery/annadanam/godavari_pushkaralu_08.jpg', title: 'Godavari Pushkaralu Seva 8' },
      { src: '/gallery/annadanam/godavari_pushkaralu_09.jpg', title: 'Godavari Pushkaralu Seva 9' },
      { src: '/gallery/annadanam/godavari_pushkaralu_10.jpg', title: 'Godavari Pushkaralu Seva 10' },
      { src: '/gallery/annadanam/godavari_pushkaralu_11.jpg', title: 'Godavari Pushkaralu Seva 11' },
      { src: '/gallery/annadanam/godavari_pushkaralu_12.jpg', title: 'Godavari Pushkaralu Seva 12' },
      { src: '/gallery/annadanam/godavari_pushkaralu_13.jpg', title: 'Godavari Pushkaralu Seva 13' },
      { src: '/gallery/annadanam/godavari_pushkaralu_14.jpg', title: 'Godavari Pushkaralu Seva 14' },
      { src: '/gallery/annadanam/godavari_pushkaralu_15.jpg', title: 'Godavari Pushkaralu Seva 15' },
    ],
  },
  {
    id: 'community',
    name: 'Community Annadanam',
    description: 'Regular community meal distribution and mass feeding camps',
    emoji: '🍛',
    cover: '/images/annadanam/annadanam1.jpg',
    photos: [
      { src: '/images/annadanam/annadanam1.jpg', title: 'Community Meal Distribution' },
      { src: '/images/annadanam/annadanam2.jpg', title: 'Food Preparation' },
      { src: '/images/annadanam/annadanam3.jpg', title: 'Mass Feeding Camp' },
      { src: '/images/annadanam/annadanam4.jpg', title: 'Pilgrim Annadanam' },
    ],
  },
  {
    id: 'daily',
    name: 'Daily Annadanam Seva',
    description: 'Everyday food distribution events and volunteer-driven Annadanam activities',
    emoji: '🙏',
    cover: '/gallery/annadanam/annadanam_event_01.jpg',
    photos: [
      { src: '/gallery/annadanam/annadanam_event_01.jpg', title: 'Annadanam Event 1' },
      { src: '/gallery/annadanam/annadanam_event_02.jpg', title: 'Annadanam Event 2' },
      { src: '/gallery/annadanam/annadanam_event_03.jpg', title: 'Annadanam Event 3' },
      { src: '/gallery/annadanam/annadanam_event_04.jpg', title: 'Annadanam Event 4' },
      { src: '/gallery/annadanam/annadanam_event_05.jpg', title: 'Annadanam Event 5' },
      { src: '/gallery/annadanam/annadanam_event_06.jpg', title: 'Annadanam Event 6' },
      { src: '/gallery/annadanam/annadanam_event_07.jpg', title: 'Annadanam Event 7' },
      { src: '/gallery/annadanam/annadanam_event_08.jpg', title: 'Annadanam Event 8' },
      { src: '/gallery/annadanam/annadanam_event_09.jpg', title: 'Annadanam Event 9' },
      { src: '/gallery/annadanam/annadanam_event_10.jpg', title: 'Annadanam Event 10' },
      { src: '/gallery/annadanam/annadanam_event_11.jpg', title: 'Annadanam Event 11' },
      { src: '/gallery/annadanam/annadanam_event_12.jpg', title: 'Annadanam Event 12' },
      { src: '/gallery/annadanam/annadanam_event_13.jpg', title: 'Annadanam Event 13' },
      { src: '/gallery/annadanam/annadanam_event_14.jpg', title: 'Annadanam Event 14' },
      { src: '/gallery/annadanam/annadanam_event_15.jpg', title: 'Annadanam Event 15' },
      { src: '/gallery/annadanam/annadanam_event_16.jpg', title: 'Annadanam Event 16' },
      { src: '/gallery/annadanam/annadanam_event_17.jpg', title: 'Annadanam Event 17' },
      { src: '/gallery/annadanam/annadanam_event_18.jpg', title: 'Annadanam Event 18' },
      { src: '/gallery/annadanam/annadanam_event_19.jpg', title: 'Annadanam Event 19' },
      { src: '/gallery/annadanam/annadanam_event_20.jpg', title: 'Annadanam Event 20' },
      { src: '/gallery/annadanam/annadanam_event_21.jpg', title: 'Annadanam Event 21' },
      { src: '/gallery/annadanam/annadanam_event_22.jpg', title: 'Annadanam Event 22' },
      { src: '/gallery/annadanam/annadanam_event_23.jpg', title: 'Annadanam Event 23' },
      { src: '/gallery/annadanam/annadanam_event_24.jpg', title: 'Annadanam Event 24' },
      { src: '/gallery/annadanam/annadanam_event_25.jpg', title: 'Annadanam Event 25' },
    ],
  },
];

/* ===== Non-Annadanam images (unchanged) ===== */
const otherImages = [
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

/* Build a flat list of all images for the "All" view */
const allAnnadanamImages = annadanamAlbums.flatMap(album =>
  album.photos.map(p => ({ ...p, cat: 'Annadanam' }))
);
const allImages = [...allAnnadanamImages, ...otherImages];

const Gallery = () => {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const [openAlbum, setOpenAlbum] = useState(null); // which album is currently open

  const handleCategoryClick = (cat) => {
    setActive(cat);
    setOpenAlbum(null); // reset album when switching categories
  };

  /* Determine what to show */
  const isAnnadanamView = active === 'Annadanam';
  const filtered = active === 'All'
    ? allImages
    : otherImages.filter(img => img.cat === active);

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
              <button key={cat} className={`gallery-filter-btn ${active === cat ? 'filter-active' : ''}`} onClick={() => handleCategoryClick(cat)}>{cat}</button>
            ))}
          </div>

          {/* === Annadanam: Album View === */}
          {isAnnadanamView && !openAlbum && (
            <>
              <h2 className="section-title" style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>🍚 Annadanam Events</h2>
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.95rem' }}>Select an event to view its photographs</p>
              <div className="album-grid">
                {annadanamAlbums.map(album => (
                  <div key={album.id} className="album-card" onClick={() => setOpenAlbum(album)}>
                    <div className="album-cover">
                      <img src={album.cover} alt={album.name} loading="lazy" />
                      <div className="album-cover-overlay">
                        <span className="album-emoji">{album.emoji}</span>
                        <span className="album-count">{album.photos.length} Photos</span>
                      </div>
                    </div>
                    <div className="album-info">
                      <h3>{album.name}</h3>
                      <p>{album.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* === Annadanam: Open Album Photos === */}
          {isAnnadanamView && openAlbum && (
            <>
              <button className="album-back-btn" onClick={() => setOpenAlbum(null)}>
                ← Back to Annadanam Events
              </button>
              <h2 className="section-title" style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{openAlbum.emoji} {openAlbum.name}</h2>
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>{openAlbum.photos.length} photographs</p>
              <div className="masonry-grid">
                {openAlbum.photos.map((img, i) => (
                  <div key={i} className="masonry-item" onClick={() => setLightbox({ ...img, cat: 'Annadanam' })}>
                    <img src={img.src} alt={img.title} loading="lazy" />
                    <div className="masonry-overlay"><span className="masonry-cat">Annadanam</span><span className="masonry-title">{img.title}</span></div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* === All other categories (including "All") === */}
          {!isAnnadanamView && (
            <div className="masonry-grid">
              {filtered.map((img, i) => (
                <div key={i} className="masonry-item" onClick={() => setLightbox(img)}>
                  <img src={img.src} alt={img.title} loading="lazy" />
                  <div className="masonry-overlay"><span className="masonry-cat">{img.cat}</span><span className="masonry-title">{img.title}</span></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      {lightbox && createPortal(
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
            <img src={lightbox.src} alt={lightbox.title} />
            <div className="lightbox-info"><h3>{lightbox.title}</h3><span>{lightbox.cat}</span></div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
export default Gallery;
