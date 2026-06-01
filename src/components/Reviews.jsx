import React from 'react';

const Reviews = () => {
  const reviews = [
    {
      name: "Sheela Srinivas",
      rating: 5,
      text: "Swami vari vigraham Chala bagundi (Swami's statue is very nice).",
      initial: "S"
    },
    {
      name: "Karnati Sharath Babu",
      rating: 5,
      text: "There is a good opportunity for those who follow the path of practice (సాధన మార్గంలో నడిచేవారికి మంచి అవకాశం ఉంది).",
      initial: "K"
    },
    {
      name: "Anil Challa",
      rating: 5,
      text: "Good for everyone.",
      initial: "A"
    }
  ];

  return (
    <section id="reviews" className="section">
      <div className="container">
        <h2 className="section-title">Devotee Experiences</h2>
        <p className="section-subtitle">4.6 Stars on Google Maps</p>
        
        <div className="reviews-grid">
          {reviews.map((review, idx) => (
            <div key={idx} className="review-card animate-fade-in" style={{ animationDelay: `${idx * 0.2}s` }}>
              <div className="stars">{'★'.repeat(review.rating)}</div>
              <p style={{ fontStyle: 'italic', fontSize: '1.125rem', color: 'var(--text-main)' }}>"{review.text}"</p>
              <div className="reviewer">
                <div className="reviewer-avatar">{review.initial}</div>
                <div>
                  <h4 style={{ fontWeight: '600', color: 'var(--secondary)' }}>{review.name}</h4>
                  <p style={{ fontSize: '0.875rem' }}>Local Guide</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
