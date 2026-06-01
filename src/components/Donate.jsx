import React from 'react';

const Donate = () => {
  return (
    <section id="donate" className="section donate-section">
      <div className="container">
        <h2 className="section-title">Support Our Causes</h2>
        <p className="section-subtitle">Your Contribution Makes a Difference</p>
        
        <div className="donate-card">
          <div className="donate-info">
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--primary)' }}>Scan & Pay</h3>
            <p style={{ marginBottom: '2rem' }}>
              Your generous donations help us maintain the ashram, organize daily poojas, and support community services like Annadanam. Every contribution helps us serve the devotees better.
            </p>
            
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ fontWeight: '600', color: 'var(--text-muted)' }}>MERCHANT NAME:</p>
              <p style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--secondary)' }}>SRI SADGURU BODHANANDA SWAMY</p>
            </div>
            
            <div className="upi-details">
              <p style={{ fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>UPI ID:</p>
              <div className="upi-id">9848380189@SBI</div>
            </div>
            
            <p style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              Supported by BHIM, SBI Pay, and all major UPI apps.
            </p>
          </div>
          
          <div className="qr-container">
            {/* Using a placeholder for the QR code, the user will replace this with their image */}
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" 
              alt="Scan to Donate" 
              className="qr-image" 
            />
            <h4 style={{ color: 'var(--primary)', fontSize: '1.5rem', fontWeight: 'bold' }}>SCAN & PAY</h4>
            <p style={{ marginTop: '1rem', textAlign: 'center', color: 'var(--text-muted)' }}>Use any UPI app to scan this code.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donate;
