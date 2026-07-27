import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';

const API_BASE = (window.location.origin.includes('localhost') || window.location.origin.includes('127.0.0.1'))
  ? 'http://localhost:5000' 
  : 'https://sri-bodhanadha.onrender.com';

const Donations = () => {
  const navigate = useNavigate();

  // Scroll to hash element on mount if present
  useEffect(() => {
    if (window.location.hash === '#sponsorship-plans') {
      const el = document.getElementById('sponsorship-plans');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 300);
      }
    }
  }, []);
  
  // Official Trust Pricing plans
  const plans = [
    { id: 1, title: 'Feed 18 People', amount: 500, people: 18, emoji: '🍛' },
    { id: 2, title: 'Feed 36 People', amount: 1000, people: 36, emoji: '🍛' },
    { id: 3, title: 'Feed 50 People', amount: 1500, people: 50, emoji: '🍛' },
    { id: 4, title: 'Feed 100 People', amount: 3000, people: 100, emoji: '🍛' },
    { id: 5, title: 'Feed 180 People', amount: 5000, people: 180, emoji: '🍛' },
    { id: 6, title: 'Feed 500 People', amount: 12500, people: 500, emoji: '🍛' },
    { id: 7, title: 'Feed 1000 People', amount: 25000, people: 1000, emoji: '🍛' }
  ];

  // States
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [customAmount, setCustomAmount] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  // Prevent background scrolling while modal is open & handle Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        handleCloseModal();
      }
    };

    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);


  // Handlers
  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      const modalEl = document.querySelector('.payment-modal');
      if (modalEl) modalEl.scrollTop = 0;
    }, 50);
  };

  const handleCustomSponsor = () => {
    const amountVal = parseFloat(customAmount);
    if (!amountVal || isNaN(amountVal) || amountVal <= 0) {
      alert('Please enter a valid amount.');
      return;
    }
    
    // Estimate people fed (approx ₹28 per person for custom, or 18 people for 500 = ₹27.7)
    const estimatedPeople = Math.floor(amountVal / 27.7);

    setSelectedPlan({
      id: 'custom',
      title: 'Custom Annadanam Sponsorship',
      amount: amountVal,
      people: estimatedPeople > 0 ? estimatedPeople : 1,
      emoji: '🙏'
    });
    setIsModalOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      const modalEl = document.querySelector('.payment-modal');
      if (modalEl) modalEl.scrollTop = 0;
    }, 50);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPlan(null);
    setName('');
    setPhone('');
    setAddress('');
  };

  const handleProceedToPayment = async (e) => {
    e.preventDefault();
    
    if (!name.trim()) {
      alert('Full Name is required.');
      return;
    }
    if (!phone.trim() || phone.length < 10) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!address.trim()) {
      alert('Address is required.');
      return;
    }

    setLoading(true);

    try {
      // 1. Create order on the backend
      const orderRes = await fetch(`${API_BASE}/api/payment/order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ amount: selectedPlan.amount })
      });

      if (!orderRes.ok) {
        throw new Error('Failed to initiate order on server.');
      }

      const orderData = await orderRes.json();

      // 2. Open Razorpay Checkout overlay
      const options = {
        key: 'rzp_live_T1PcynVlwOS8Kf', // Trust Key ID (Provided by user)
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Sri Sadguru Bodhananda Swami Charitable Trust',
        description: `Annadanam Sponsorship - ${selectedPlan.title}`,
        order_id: orderData.id,
        handler: async function (response) {
          // 3. Verify payment signature on backend
          try {
            const verifyRes = await fetch(`${API_BASE}/api/payment/verify`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                name: name,
                phone: phone,
                address: address,
                purpose: 'Annadanam',
                peopleFed: selectedPlan.people,
                amount: selectedPlan.amount
              })
            });

            if (!verifyRes.ok) {
              throw new Error('Payment signature verification failed.');
            }

            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              handleCloseModal();
              // Navigate to Thank You page
              navigate('/thank-you', {
                state: {
                  name,
                  phone,
                  address,
                  amount: selectedPlan.amount,
                  peopleFed: selectedPlan.people,
                  paymentId: response.razorpay_payment_id,
                  receiptNumber: verifyData.receiptNumber,
                  purpose: 'Annadanam',
                  date: new Date().toLocaleDateString('en-IN'),
                  time: new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' })
                }
              });
            } else {
              alert(`Payment verification failed: ${verifyData.error}`);
            }
          } catch (verifyError) {
            console.error(verifyError);
            alert('Error verifying payment with the backend. Please contact the administrator.');
          }
        },
        prefill: {
          name: name,
          contact: phone
        },
        theme: {
          color: '#F97316'
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error(err);
      alert('Could not proceed with the payment. Please verify the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter">
      <section className="page-hero page-hero-donate">
        <div className="page-hero-overlay"></div>
        <div className="container">
          <h1>🙏 Donate</h1>
          <p>Your Generosity Fuels Our Mission of Service</p>
        </div>
      </section>

      {/* Cause categories */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Support Our Causes</h2>
          <div className="section-divider"></div>
          <div className="donate-categories">
            <div className="donate-cat-card" style={{ cursor: 'pointer' }} onClick={() => document.getElementById('sponsorship-plans').scrollIntoView({ behavior: 'smooth' })}>
              <div className="donate-cat-icon">🍚</div>
              <h3>Annadanam</h3>
              <p>Feed the hungry and needy</p>
            </div>
            <div className="donate-cat-card">
              <div className="donate-cat-icon">🏛</div>
              <h3>Temple Development</h3>
              <p>Help build & maintain</p>
            </div>
            <div className="donate-cat-card">
              <div className="donate-cat-icon">🔧</div>
              <h3>Ashram Maintenance</h3>
              <p>Daily upkeep & care</p>
            </div>
            <div className="donate-cat-card">
              <div className="donate-cat-icon">🎉</div>
              <h3>Festival Programs</h3>
              <p>Sponsor celebrations</p>
            </div>
            <div className="donate-cat-card">
              <div className="donate-cat-icon">🤝</div>
              <h3>Community Welfare</h3>
              <p>Support the needy</p>
            </div>
            <div className="donate-cat-card">
              <div className="donate-cat-icon">📚</div>
              <h3>Education Support</h3>
              <p>Empower through learning</p>
            </div>
          </div>
        </div>
      </section>

      {/* Official Trust Sponsorship Plans */}
      <section className="section" id="sponsorship-plans" style={{ background: 'var(--background-warm)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <h2 className="section-title">🍚 Annadanam Sponsorship Plans</h2>
          <p className="section-subtitle">Choose a sponsorship card to feed the devotees and needy</p>
          <div className="section-divider"></div>

          <div className="sponsorship-grid">
            {plans.map((plan) => (
              <div className="sponsorship-card" key={plan.id}>
                <div className="sponsorship-emoji">{plan.emoji}</div>
                <div className="sponsorship-title">{plan.title}</div>
                <div className="sponsorship-amount">₹{plan.amount.toLocaleString('en-IN')}</div>
                <button className="btn btn-primary" onClick={() => handlePlanSelect(plan)}>
                  Sponsor Annadanam
                </button>
              </div>
            ))}

            {/* Custom Sponsorship Card */}
            <div className="sponsorship-card">
              <div className="sponsorship-emoji">🙏</div>
              <div className="sponsorship-title">Custom Annadanam Sponsorship</div>
              <div style={{ width: '100%', marginBottom: '1.25rem' }}>
                <input
                  type="number"
                  placeholder="Enter Your Amount"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.95rem',
                    textAlign: 'center',
                    boxSizing: 'border-box',
                    outline: 'none',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                />
              </div>
              <button className="btn btn-primary" onClick={handleCustomSponsor}>
                Sponsor Now
              </button>
            </div>
          </div>
        </div>
      </section>



      <section className="section impact-stats-section">
        <div className="container">
          <h2 className="section-title" style={{ color: 'white' }}>Your Impact</h2>
          <div className="section-divider"></div>
          <div className="impact-grid">
            <div className="impact-card"><span className="impact-num">1,00,000+</span><span>Meals Served</span></div>
            <div className="impact-card"><span className="impact-num">10,000+</span><span>Devotees Supported</span></div>
            <div className="impact-card"><span className="impact-num">500+</span><span>Events Conducted</span></div>
            <div className="impact-card"><span className="impact-num">18+</span><span>Years of Service</span></div>
          </div>
        </div>
      </section>

      {/* Donation Form Modal */}
      {isModalOpen && selectedPlan && createPortal(
        <div className="payment-modal-overlay" onClick={handleCloseModal} role="dialog" aria-modal="true">
          <div className="payment-modal" onClick={(e) => e.stopPropagation()}>
            <button className="payment-modal-close" onClick={handleCloseModal} aria-label="Close modal">×</button>

            <div className="payment-modal-header">
              <h3>Sponsor Details</h3>
              <p>Please enter your details to complete your sponsorship</p>
            </div>

            <div className="payment-modal-body">
              <div className="payment-summary">
                <div className="summary-row">
                  <span>Purpose:</span>
                  <span style={{ fontWeight: '600', color: 'var(--secondary)' }}>Annadanam</span>
                </div>
                <div className="summary-row">
                  <span>Selected Plan:</span>
                  <span style={{ fontWeight: '600', color: 'var(--secondary)' }}>{selectedPlan.title}</span>
                </div>
                <div className="summary-row">
                  <span>Amount:</span>
                  <span className="summary-amount">₹{selectedPlan.amount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleProceedToPayment} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Full Name <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="Enter Full Name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ width: '100%' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Mobile Number <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="tel"
                    placeholder="Enter 10-Digit Mobile Number"
                    required
                    pattern="[0-9]{10}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{ width: '100%' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Address <span style={{ color: 'red' }}>*</span></label>
                  <textarea
                    placeholder="Enter Your Address"
                    required
                    rows="3"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    style={{ width: '100%' }}
                  />
                </div>


                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '1rem' }}
                >
                  {loading ? 'Processing...' : `Proceed To Payment ₹${selectedPlan.amount.toLocaleString('en-IN')}`}
                </button>
              </form>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default Donations;
