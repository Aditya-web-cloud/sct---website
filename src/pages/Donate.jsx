import React, { useState } from 'react';
import PageHero from '../components/PageHero';

const DONATION_TIERS = [
  { amount: 1000, label: '₹1,000', impact: 'Provides foundational school books and stationary kits for 2 primary students for 1 year.' },
  { amount: 2500, label: '₹2,500', impact: 'Funds practical science experiment kits and STEM lab supplies for an entire village classroom club.' },
  { amount: 5000, label: '₹5,000', impact: 'Sponsors comprehensive pedagogical teacher training for 3 primary rural educators in Odisha.' },
  { amount: 10000, label: '₹10,000', impact: 'Provides clean drinking water filter systems and WASH sanitation maintenance for an entire school.' },
  { amount: 25000, label: '₹25,000', impact: 'Sponsors a full merit scholarship for an underprivileged student preparing for IIT-JEE/NEET at Vidwan Classes.' }
];

export default function Donate({ onShowToast }) {
  const [frequency, setFrequency] = useState('one-time');
  const [amount, setAmount] = useState(2500);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pan, setPan] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMode, setPaymentMode] = useState('upi');
  const [submittedReceipt, setSubmittedReceipt] = useState(null);

  const activeTier = DONATION_TIERS.find((t) => t.amount === amount);
  const impactSummary = activeTier
    ? activeTier.impact
    : `Your generous contribution of ₹${amount.toLocaleString('en-IN')} fuels rural school education, science exposure, and nutrition.`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !amount) return;

    const receipt = {
      receiptNo: `SCT-80G-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      name,
      email,
      phone,
      pan: pan || 'Applied / NA',
      amount,
      frequency,
      paymentMode: paymentMode.toUpperCase()
    };

    setSubmittedReceipt(receipt);
    if (onShowToast) {
      onShowToast(`🎉 Thank you, ${name}! Your gift of ₹${amount.toLocaleString('en-IN')} has been acknowledged with 80G tax benefit.`);
    }
  };

  return (
    <div className="donate-page animate-fade-in">
      <PageHero
        tag="Transparent &amp; Accountable"
        title="Donate &amp; Fuel"
        highlight="A Child's Education"
        subtitle="100% of your gift goes toward classroom workbooks, laboratory experiments, school clean water, and emergency relief in Odisha."
        breadcrumbs={[{ label: 'Donate Online' }]}
      />

      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          {submittedReceipt ? (
            /* Confirmation & Simulated 80G Certificate Card */
            <div style={{
              maxWidth: '680px',
              margin: '0 auto',
              background: '#ffffff',
              borderRadius: 'var(--border-radius-lg)',
              padding: '40px',
              boxShadow: 'var(--shadow-xl)',
              border: '2px solid var(--primary-500)',
              textAlign: 'center'
            }}>
              <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'var(--primary-100)', color: 'var(--primary-600)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', marginBottom: '16px' }}>
                <i className="fa-solid fa-circle-check"></i>
              </div>

              <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--primary-900)', fontSize: '1.8rem', marginBottom: '8px' }}>
                Thank You for Your Generosity!
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '24px' }}>
                Your donation receipt and Section 80G Tax Exemption Certificate have been generated.
              </p>

              {/* Receipt Table */}
              <div style={{ background: 'var(--bg-subtle)', borderRadius: 'var(--border-radius-md)', padding: '24px', textAlign: 'left', marginBottom: '24px', border: '1px solid rgba(15,88,53,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(15,23,42,0.08)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Receipt Number:</span>
                  <strong>{submittedReceipt.receiptNo}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(15,23,42,0.08)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Date:</span>
                  <strong>{submittedReceipt.date}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(15,23,42,0.08)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Donor Name:</span>
                  <strong>{submittedReceipt.name}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(15,23,42,0.08)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Amount Paid:</span>
                  <strong style={{ color: 'var(--primary-700)', fontSize: '1.2rem' }}>₹{submittedReceipt.amount.toLocaleString('en-IN')}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(15,23,42,0.08)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>PAN Number:</span>
                  <strong>{submittedReceipt.pan}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Tax Benefit:</span>
                  <span style={{ color: '#16a34a', fontWeight: '700' }}>50% Tax Deduction under Sec 80G</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => window.print()}
                >
                  <i className="fa-solid fa-print"></i>
                  <span>Print Receipt</span>
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSubmittedReceipt(null)}
                >
                  <span>Make Another Donation</span>
                </button>
              </div>
            </div>
          ) : (
            /* Donation Form Grid */
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '50px' }}>
              {/* Left Column: Interactive Calculator & Form */}
              <div>
                {/* Frequency Selector */}
                <div className="calc-tabs" style={{ justifyContent: 'flex-start', marginBottom: '24px' }}>
                  <button
                    type="button"
                    className={`calc-tab-btn ${frequency === 'one-time' ? 'active' : ''}`}
                    onClick={() => setFrequency('one-time')}
                  >
                    One-Time Gift
                  </button>
                  <button
                    type="button"
                    className={`calc-tab-btn ${frequency === 'monthly' ? 'active' : ''}`}
                    onClick={() => setFrequency('monthly')}
                  >
                    Monthly Impact Champion
                  </button>
                </div>

                {/* Amount Tier Selector */}
                <label className="form-label" style={{ fontSize: '1rem', marginBottom: '10px' }}>Select Donation Amount</label>
                <div className="amount-selector-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))' }}>
                  {DONATION_TIERS.map((tier) => (
                    <button
                      key={tier.amount}
                      type="button"
                      className={`amount-btn ${amount === tier.amount ? 'active' : ''}`}
                      onClick={() => setAmount(tier.amount)}
                      style={{ fontSize: '1.1rem', padding: '12px' }}
                    >
                      {tier.label}
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="custom-donation-input-wrap" style={{ background: 'var(--bg-subtle)', borderColor: 'rgba(15,88,53,0.2)' }}>
                  <span style={{ color: 'var(--primary-700)' }}>₹</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    style={{ color: 'var(--primary-900)' }}
                    placeholder="Enter custom amount"
                    required
                  />
                </div>

                {/* Dynamic Impact Display Box */}
                <div className="donation-impact-card" style={{ background: 'var(--primary-50)', borderColor: 'rgba(27,156,93,0.3)' }}>
                  <div className="donation-impact-icon">
                    <i className="fa-solid fa-gift"></i>
                  </div>
                  <div className="donation-impact-info">
                    <h4 style={{ color: 'var(--primary-900)' }}>Your Direct Impact</h4>
                    <p style={{ color: 'var(--primary-800)' }}>{impactSummary}</p>
                  </div>
                </div>

                {/* Donor Details Form */}
                <form onSubmit={handleSubmit} style={{ marginTop: '24px' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: 'var(--primary-900)', marginBottom: '14px' }}>
                    Donor Information (for 80G Tax Exemption)
                  </h3>

                  <div className="form-group-row">
                    <div className="form-group">
                      <label className="form-label">Full Name (As per PAN) *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Alok Das"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alok@example.com"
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
                        placeholder="+91"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">PAN Number (for 80G Receipt)</label>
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

                  <div className="form-group">
                    <label className="form-label">Address (Optional)</label>
                    <input
                      type="text"
                      className="form-control"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street, City, PIN Code"
                    />
                  </div>

                  {/* Payment Mode */}
                  <div className="form-group">
                    <label className="form-label">Select Payment Channel</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <label style={{
                        padding: '12px',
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
                          name="pay"
                          value="upi"
                          checked={paymentMode === 'upi'}
                          onChange={() => setPaymentMode('upi')}
                        />
                        <span><i className="fa-solid fa-qrcode" style={{ color: 'var(--primary-600)' }}></i> <strong>UPI / QR (Instant)</strong></span>
                      </label>

                      <label style={{
                        padding: '12px',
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
                          name="pay"
                          value="card"
                          checked={paymentMode === 'card'}
                          onChange={() => setPaymentMode('card')}
                        />
                        <span><i className="fa-solid fa-credit-card" style={{ color: 'var(--primary-600)' }}></i> <strong>NetBanking / Card</strong></span>
                      </label>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-gold" style={{ width: '100%', padding: '16px', fontSize: '1.1rem', marginTop: '10px' }}>
                    <i className="fa-solid fa-lock"></i>
                    <span>Confirm Donation of ₹{amount.toLocaleString('en-IN')}</span>
                  </button>
                </form>
              </div>

              {/* Right Column: Bank Details & 80G Explanation */}
              <div>
                <div style={{ background: 'var(--bg-subtle)', borderRadius: 'var(--border-radius-lg)', padding: '30px', border: '1px solid rgba(15,88,53,0.08)' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', color: 'var(--primary-900)', marginBottom: '10px' }}>
                    <i className="fa-solid fa-shield-halved" style={{ color: 'var(--accent-500)', marginRight: '8px' }}></i>
                    Section 80G Tax Exemption
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '18px' }}>
                    Under Section 80G of the Indian Income Tax Act, 1961, Indian residents donating to Subhadra Charitable Trust can claim a <strong>50% tax deduction</strong> on their taxable income.
                  </p>

                  <div style={{ background: '#ffffff', padding: '16px', borderRadius: '8px', borderLeft: '3px solid var(--primary-600)', marginBottom: '24px' }}>
                    <strong style={{ fontSize: '0.85rem', color: 'var(--primary-900)', display: 'block', marginBottom: '4px' }}>Example:</strong>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      If your taxable income is ₹10,00,000 and you donate ₹20,000 to SCT, ₹10,000 is directly deducted from your taxable income.
                    </span>
                  </div>

                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', color: 'var(--primary-900)', marginBottom: '12px' }}>
                    Direct Bank Transfer / NEFT / RTGS
                  </h4>
                  <div className="bank-details-card" style={{ marginTop: '0', padding: '20px' }}>
                    <div className="bank-detail-row">
                      <span className="bank-detail-label">Beneficiary:</span>
                      <span className="bank-detail-val">Subhadra Charitable Trust</span>
                    </div>
                    <div className="bank-detail-row">
                      <span className="bank-detail-label">Bank Name:</span>
                      <span className="bank-detail-val">Axis Bank Ltd.</span>
                    </div>
                    <div className="bank-detail-row">
                      <span className="bank-detail-label">Branch:</span>
                      <span className="bank-detail-val">Chandrasekharpur, Bhubaneswar</span>
                    </div>
                    <div className="bank-detail-row">
                      <span className="bank-detail-label">Account Type:</span>
                      <span className="bank-detail-val">Current Account</span>
                    </div>
                    <div className="bank-detail-row">
                      <span className="bank-detail-label">Account No:</span>
                      <span className="bank-detail-val">919010023456789</span>
                    </div>
                    <div className="bank-detail-row">
                      <span className="bank-detail-label">IFSC Code:</span>
                      <span className="bank-detail-val">UTIB0001234</span>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '14px', lineHeight: '1.5' }}>
                    *After direct NEFT/RTGS transfer, please email the transaction reference and your PAN to <a href="mailto:subhadratrust@gmail.com" style={{ color: 'var(--primary-700)', fontWeight: '700' }}>subhadratrust@gmail.com</a> for your official receipt.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
