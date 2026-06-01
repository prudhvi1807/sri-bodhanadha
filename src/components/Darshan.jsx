import React from 'react';

const Darshan = () => {
  const photos = [
    {
      url: "https://images.unsplash.com/photo-1596791244365-eb7325608c02?q=80&w=800&auto=format&fit=crop",
      title: "Lord Krishna & Radha Devi",
      desc: "Beautifully decorated white marble statues adorned with colorful garments and flower garlands."
    },
    {
      url: "https://images.unsplash.com/photo-1575027582531-9a7c36a282cb?q=80&w=800&auto=format&fit=crop",
      title: "Sri Sadguru Bodhananda Swami",
      desc: "Seated spiritual master's white marble statue, where rituals are performed by priests."
    },
    {
      url: "https://images.unsplash.com/photo-1602492750393-2c1766e4a29a?q=80&w=800&auto=format&fit=crop",
      title: "Temple Entrance",
      desc: "The sacred entrance decorated with vibrant yellow flower garlands, welcoming all devotees."
    }
  ];

  return (
    <section id="darshan" className="section gallery-section">
      <div className="container">
        <h2 className="section-title">Divine Darshan</h2>
        <p className="section-subtitle">Glimpses of the Ashram</p>
        
        <div className="gallery-grid">
          {photos.map((photo, idx) => (
            <div key={idx} className="gallery-item">
              <img src={photo.url} alt={photo.title} className="gallery-img" />
              <div className="gallery-content">
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{photo.title}</h4>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.875rem' }}>{photo.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Darshan;
