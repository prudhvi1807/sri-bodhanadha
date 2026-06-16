import React, { useState } from 'react';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Please enter your name.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 10) {
      alert('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!message.trim()) {
      alert('Please enter your message.');
      return;
    }

    const msg = `🙏 New Website Enquiry

Name: ${name}

Phone: ${phone}

Subject: ${subject}

Message:
${message}

Sent from Sri Sadguru Bodhananda Swami Charitable Trust Website`;

    const encodedMessage = encodeURIComponent(msg);
    window.open(`https://wa.me/919391264337?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="page-enter">
      <section className="page-hero page-hero-contact">
        <div className="page-hero-overlay"></div>
        <div className="container"><h1>📞 Contact Us</h1><p>We Welcome Your Visit & Support</p></div>
      </section>
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info-section">
              <h2>Get in Touch</h2>
              <div className="section-divider" style={{ margin: '1rem 0 2rem' }}></div>
              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <div><h4>Address</h4><p>Main Road, Ambarupeta, Nandigama Mandalam, Krishna District, Andhra Pradesh - 521185</p></div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📞</div>
                  <div><h4>Phone</h4><p>+91 93912 64337</p></div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">🕉</div>
                  <div><h4>Registration</h4><p>Regd. No. 233/2006</p></div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">⏰</div>
                  <div><h4>Ashram Timings</h4><p>Open daily: 6:00 AM - 8:00 PM</p></div>
                </div>
              </div>
            </div>
            <div className="contact-form-section">
              <h2>Send a Message</h2>
              <div className="section-divider" style={{ margin: '1rem 0 2rem' }}></div>
              <form className="contact-form" onSubmit={handleSubmit}>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  required 
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  required 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  required
                  pattern="[0-9]{10}"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
                <select 
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                >
                  <option>General Inquiry</option>
                  <option>Donation Support</option>
                  <option>Volunteer</option>
                  <option>Visit Ashram</option>
                  <option>Annadanam Sponsorship</option>
                </select>
                <textarea 
                  placeholder="Your Message" 
                  rows="4" 
                  required 
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                ></textarea>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message 🙏</button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <section className="section" style={{ padding: '0 0 4rem', background: 'var(--background-alt)' }}>
        <div className="container">
          <div className="map-container">
            <iframe src="https://maps.google.com/maps?q=Sri%20Sadguru%20Bodhananda%20Swami%20Ashram,%20Main%20road,%20Ambarupeta,%20Andhra%20Pradesh%20521185&t=&z=15&ie=UTF8&iwloc=&output=embed" width="100%" height="450" style={{ border: 0, borderRadius: 'var(--radius-lg)' }} allowFullScreen loading="lazy" title="Ashram Location"></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
