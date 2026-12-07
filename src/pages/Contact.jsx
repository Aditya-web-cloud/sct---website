import React, { useState } from 'react';
import PageHero from '../components/PageHero';
import { SOCIAL_LINKS } from '../constants/socialLinks';

const FAQS = [
  {
    q: 'How do I receive my 80G tax exemption certificate after donating?',
    a: 'When you donate online through our portal or by bank transfer, your 80G receipt is automatically generated and emailed to your registered address with the official trust seal.'
  },
  {
    q: 'Can corporate companies partner with Subhadra Charitable Trust under CSR?',
    a: 'Yes, Subhadra Charitable Trust is registered with the Ministry of Corporate Affairs under Form CSR-1 and is fully compliant to execute high-impact corporate social responsibility programs.'
  },
  {
    q: 'How can students or professionals volunteer or intern with SCT?',
    a: 'We offer flexible on-ground and virtual volunteering opportunities in primary teaching, STEM demonstration, content writing, rural surveys, and disaster relief. Simply select "Volunteering" on our contact form.'
  },
  {
    q: 'Where do the educational workshops and science programs take place?',
    a: 'We operate across all 30 districts of Odisha with primary concentrations in rural schools, as well as educational exposure programs extending to Jharkhand, West Bengal, and premier national institutes.'
  }
];

export default function Contact({ onShowToast }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [purpose, setPurpose] = useState('csr');
  const [message, setMessage] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    if (onShowToast) {
      onShowToast(`✨ Thank you, ${name}! Your inquiry has been routed to our leadership team. We will get back to you within 24 hours.`);
    }

    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="contact-page animate-fade-in">
      <PageHero
        tag="We Are Here To Assist"
        title="Contact &amp;"
        highlight="Collaborate With Us"
        subtitle="Connect with our administrative headquarters in Bhubaneswar for CSR partnerships, institutional visits, volunteering, and general inquiries."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="contact-grid">
            {/* Contact Details Card */}
            <div className="contact-card-box">
              <div className="section-tag">
                <i className="fa-solid fa-building"></i> Administrative Offices
              </div>
              <h2 className="section-title" style={{ fontSize: '2rem' }}>
                Join Hands With <span>SCT Odisha</span>
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Whether you represent a corporate CSR wing, an academic institution, or are an individual looking to mentor rural children, our doors are open.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>
                  <div className="contact-info-text">
                    <h4>Office for Communication</h4>
                    <p>308, Mahanee Complex, District Center (Near Axis Bank), Chandrasekharpur, Bhubaneswar - 751016, Odisha, India</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fa-solid fa-landmark"></i>
                  </div>
                  <div className="contact-info-text">
                    <h4>Registered Head Office</h4>
                    <p>Subhadra Charitable Trust, 6th Avenue, Flat No. 149, Block-6 (Lilly), Chandrasekharpur, Bhubaneswar - 751016, Khurda, Odisha</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <div className="contact-info-text">
                    <h4>Telephone &amp; Helpline</h4>
                    <p><a href="tel:+91-9439112233">+91-9439112233</a></p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div className="contact-info-text">
                    <h4>Official Email</h4>
                    <p><a href="mailto:subhadratrust@gmail.com">subhadratrust@gmail.com</a></p>
                  </div>
                </div>
              </div>

              {/* Social Channels Connection */}
              <div style={{ marginTop: '28px', paddingTop: '22px', borderTop: '1px solid rgba(15,88,53,0.1)' }}>
                <h4 style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--primary-900)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '14px' }}>
                  Official Social Media Pages
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                  {SOCIAL_LINKS.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 14px',
                        borderRadius: '8px',
                        background: 'var(--bg-subtle)',
                        border: '1px solid rgba(15,23,42,0.06)',
                        color: 'var(--primary-900)',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        transition: 'all 0.25s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--primary-50)';
                        e.currentTarget.style.borderColor = 'var(--primary-400)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'var(--bg-subtle)';
                        e.currentTarget.style.borderColor = 'rgba(15,23,42,0.06)';
                        e.currentTarget.style.transform = 'none';
                      }}
                    >
                      <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--primary-700)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.82rem', flexShrink: 0 }}>
                        <i className={soc.icon}></i>
                      </div>
                      <div style={{ flexGrow: 1, overflow: 'hidden' }}>
                        <span style={{ display: 'block', lineHeight: 1.2 }}>{soc.name}</span>
                        <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: '400', display: 'block', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{soc.handle}</span>
                      </div>
                      <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: '0.74rem', color: 'var(--primary-500)' }}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="contact-form-box">
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--primary-900)', marginBottom: '6px' }}>
                Send Us an Inquiry
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '22px' }}>
                Fill out the message form below and our programmatic desk will reach out promptly.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="form-group-row">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Dr. Priyabrata Jena"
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
                      placeholder="jena@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-group-row">
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Interest Area *</label>
                    <select
                      className="form-control"
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                    >
                      <option value="csr">CSR / Corporate Partnership</option>
                      <option value="volunteer">Volunteering / Internship Opportunity</option>
                      <option value="school">School / Institute Exposure Visit</option>
                      <option value="donation">Donation Inquiry / 80G Receipt</option>
                      <option value="general">General Query / Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Your Message *</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how you would like to collaborate or ask a question..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px', fontSize: '1rem' }}>
                  <i className="fa-solid fa-paper-plane"></i>
                  <span>Submit Inquiry</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="section-padding" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container" style={{ maxWidth: '840px' }}>
          <div className="section-header">
            <div className="section-tag gold">
              <i className="fa-solid fa-circle-question"></i> Clear Answers
            </div>
            <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
            <p className="section-subtitle">
              Have questions about our tax exemptions, governance, or volunteering? Find answers below.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  style={{
                    background: '#ffffff',
                    borderRadius: 'var(--border-radius-md)',
                    overflow: 'hidden',
                    border: '1px solid rgba(15,88,53,0.1)',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    style={{
                      width: '100%',
                      padding: '18px 24px',
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      color: 'var(--primary-900)'
                    }}
                  >
                    <span>{faq.q}</span>
                    <i className={`fa-solid ${isOpen ? 'fa-minus' : 'fa-plus'}`} style={{ color: 'var(--primary-600)', fontSize: '0.9rem' }}></i>
                  </button>

                  {isOpen && (
                    <div style={{ padding: '0 24px 20px', color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.7', borderTop: '1px solid rgba(15,23,42,0.06)', paddingTop: '14px' }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
