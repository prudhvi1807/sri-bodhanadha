import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container animate-fade-in">
        <div className="hero-content">
          <h1 className="hero-title">SRI SADGURU BODHANANDA SWAMY ASHRAM TRUST</h1>
          <p className="hero-subtitle">Sri Sadguru Bodhananda Swami Ashram Trust - A spiritual sanctuary in Ambarupeta, finding peace on the path of practice.</p>
          <div className="flex gap-4 mt-4 hero-buttons">
            <a href="#donate" className="btn btn-primary">Donate Now</a>
            <a href="#about" className="btn btn-secondary" style={{ color: 'white', borderColor: 'white' }}>Learn More</a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <img 
            src="https://res.cloudinary.com/dxtdv6etl/image/upload/v1780313753/WhatsApp_Image_2026-06-01_at_14.02.53_iaqhnp.jpg" 
            alt="Sri Bodhananda Ashram" 
            className="hero-foreground-img" 
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
