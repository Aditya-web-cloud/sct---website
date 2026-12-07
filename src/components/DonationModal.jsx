import React, { useState, useEffect } from 'react';

export default function DonationModal({ isOpen, onClose, initialAmount = 1000, onDonationComplete }) {
  const [amount, setAmount] = useState(initialAmount);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pan, setPan] = useState('');
  const [paymentMode, setPaymentMode] = useState('upi');

  useEffect(() => {
    if (initialAmount) {
      setAmount(initialAmount);
    }
  }, [initialAmount]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !amount) return;

    if (onDonationComplete) {
      onDonationComplete({
        name,
        email,
        amount,
        pan,
        paymentMode
      });
    }

    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <i className="fa-solid fa-xmark"></i>
        </button>

        <div className="modal-header-bg">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(245,158,11,0.2)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '700', color: 'var(--accent-400)', marginBottom: '8px' }}>
            <i className="fa-solid fa-shield-halved"></i> 80G Tax Exemption Eligible
          </div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', marginBottom: '6px' }}>
            Make a Life-Changing Gift
          </h3>
          <p style={{ fontSize: '0.88rem', color: '#e2e8f0' }}>
            Every contribution directly funds student workbooks, laboratory kits, and nutrition in rural schools.
          </p>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            {/* Amount Selection */}
            <div className="form-group">
              <label className="form-label">Select or Enter Amount (INR)</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '12px' }}>
                {[500, 1000, 2500, 5000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setAmount(amt)}
                    style={{
                      padding: '10px 6px',
                      borderRadius: '8px',
                      border: amount === amt ? '2px solid var(--accent-500)' : '1px solid rgba(15,88,53,0.15)',
                      background: amount === amt ? 'var(--primary-50)' : '#ffffff',
                      color: amount === amt ? 'var(--primary-800)' : 'var(--text-main)',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    ₹{amt.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>

              <div className="custom-amount-box" style={{ marginBottom: '8px' }}>
                <span style={{ color: 'var(--primary-700)' }}>₹</span>
                <input
                  type="number"
                  className="custom-amount-input"
                  style={{ color: 'var(--primary-900)', background: '#f8faf8', borderColor: 'rgba(15,88,53,0.25)' }}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  required
                />
              </div>
            </div>

            {/* Donor Information */}
            <div className="form-group-row">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Patel"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email (for 80G Certificate) *</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ramesh@gmail.com"
                  required
                />
              </div>
            </div>

            <div className="form-group-row">
              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input
                  type="tel"
                  className="form-control"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">PAN Number (for 80G tax benefit)</label>
                <input
                  type="text"
                  className="form-control"
                  value={pan}
                  onChange={(e) => setPan(e.target.value.toUpperCase())}
                  placeholder="ABCDE1234F"
                  maxLength={10}
                />
              </div>
            </div>

            {/* Payment Mode Selection */}
            <div className="form-group">
              <label className="form-label">Select Payment Method</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <label style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: paymentMode === 'upi' ? '2px solid var(--primary-600)' : '1px solid rgba(15,88,53,0.15)',
                  background: paymentMode === 'upi' ? 'var(--primary-50)' : '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer'
                }}>
                  <input
                    type="radio"
                    name="modal-payment"
                    value="upi"
                    checked={paymentMode === 'upi'}
                    onChange={() => setPaymentMode('upi')}
                  />
                  <span><i className="fa-solid fa-qrcode" style={{ color: 'var(--primary-600)' }}></i> <strong>UPI / QR</strong></span>
                </label>

                <label style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: paymentMode === 'card' ? '2px solid var(--primary-600)' : '1px solid rgba(15,88,53,0.15)',
                  background: paymentMode === 'card' ? 'var(--primary-50)' : '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer'
                }}>
                  <input
                    type="radio"
                    name="modal-payment"
                    value="card"
                    checked={paymentMode === 'card'}
                    onChange={() => setPaymentMode('card')}
                  />
                  <span><i className="fa-solid fa-credit-card" style={{ color: 'var(--primary-600)' }}></i> <strong>Cards / NetBanking</strong></span>
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-gold" style={{ width: '100%', padding: '15px', fontSize: '1.05rem', marginTop: '10px' }}>
              <i className="fa-solid fa-lock"></i>
              <span>Complete Donation of ₹{Number(amount || 0).toLocaleString('en-IN')}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
