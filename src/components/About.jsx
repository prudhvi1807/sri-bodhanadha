import React from 'react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About The Ashram</h2>
        <p className="section-subtitle">A Sanctuary of Peace and Devotion</p>
        
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Welcome to Sri Sadguru Bodhananda Swami Ashram Trust</h3>
            <p style={{ marginBottom: '1.5rem' }}>
              Located in the serene surroundings of Main road, Ambarupeta, Andhra Pradesh, our ashram trust provides a spiritual retreat for seekers. We are dedicated to the path of practice (పరమార్థ సాధన), guiding individuals toward inner peace and self-realization.
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              The ashram serves as a place of worship, meditation, and community service. We believe in living a life of devotion and offering a welcoming environment for all those who wish to walk the spiritual path.
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '2rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ color: 'var(--primary)' }}>✔</span> Daily Poojas and Rituals
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ color: 'var(--primary)' }}>✔</span> Spiritual Guidance and Meditation
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ color: 'var(--primary)' }}>✔</span> Community Service and Charity
              </li>
            </ul>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1548625361-ec84fb413d7e?q=80&w=1000&auto=format&fit=crop" 
              alt="Temple Entrance" 
              style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xl)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
