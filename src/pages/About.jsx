import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';

export default function About() {
  return (
    <div className="about-page animate-fade-in">
      <PageHero
        tag="About Subhadra Charitable Trust"
        title="Pioneering Hope &"
        highlight="Grassroots Transformation"
        subtitle="Registered in 2011 in Bhubaneswar, Odisha, SCT brings holistic education, science curiosity, and socioeconomic empowerment to every corner of Eastern India."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Main Narrative Section */}
      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="about-grid">
            <div>
              <div className="section-tag">
                <i className="fa-solid fa-book"></i> Our Genesis &amp; Growth
              </div>
              <h2 className="section-title">
                Founded on Compassion, <span>Driven by Excellence</span>
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.8', marginBottom: '16px' }}>
                Subhadra Charitable Trust (SCT) was formally registered in 2011 by a dedicated cadre of social activists, educators, and technocrats from Odisha. Headquartered in Bhubaneswar, the trust operates across all 30 districts of Odisha—both in tribal, coastal rural hinterlands and urban settlements.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.8', marginBottom: '16px' }}>
                With the core objective of inducing tenacious, measurable, and tangible interventions for the holistic development of vulnerable families, SCT has continuously expanded its thematic footprint. Guided and inspired by the United Nations Sustainable Development Goals (SDGs), the trust works synergistically across quality education, healthcare, nutrition, livelihood, women empowerment, clean water, and disaster resilience.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.8', marginBottom: '24px' }}>
                Our flagship execution of the <strong>Learning Recovery Program (LRP)</strong> with the Odisha School Education Program Authority (OSEPA) set a national benchmark by reaching 24,000 schools and 20,00,000 students in record time.
              </p>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Link to="/programs" className="btn btn-primary">
                  <span>Explore Flagship Programs</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  <span>Contact Our Office</span>
                </Link>
              </div>
            </div>

            <div>
              <img
                src="https://www.subhadracharitabletrust.org/img/about/about-image.jpg"
                alt="SCT Volunteers and Students"
                style={{ width: '100%', height: 'auto', aspectRatio: '4 / 3', maxHeight: '440px', objectFit: 'cover', objectPosition: 'center', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--shadow-xl)', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Values (S - C - T) */}
      <section className="section-padding" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag gold">
              <i className="fa-solid fa-compass"></i> Guiding Principles
            </div>
            <h2 className="section-title">Our Vision, Mission &amp; <span>Values</span></h2>
            <p className="section-subtitle">
              The ethical compass that guides every classroom visit, scientific workshop, and community outreach.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
            {/* Vision */}
            <div style={{ background: '#ffffff', padding: '36px', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--shadow-md)', borderTop: '5px solid var(--primary-600)' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'var(--primary-100)', color: 'var(--primary-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: '18px' }}>
                <i className="fa-solid fa-eye"></i>
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: '800', color: 'var(--primary-900)', marginBottom: '12px' }}>
                Our Vision
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: '1.7' }}>
                To establish and empower an equitable society based on socio-economic liberty, justice, and human dignity, where all children and families receive their fundamental rights and contribute to sustainable prosperity.
              </p>
            </div>

            {/* Mission */}
            <div style={{ background: '#ffffff', padding: '36px', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--shadow-md)', borderTop: '5px solid var(--accent-500)' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'var(--accent-100)', color: 'var(--accent-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: '18px' }}>
                <i className="fa-solid fa-bullseye"></i>
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: '800', color: 'var(--primary-900)', marginBottom: '12px' }}>
                Our Mission
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: '1.7' }}>
                To assist and uplift disadvantaged stakeholders through educational pedagogy, grassroots scientific curiosity, teacher training, health interventions, and livelihood enhancement at individual and village community levels.
              </p>
            </div>

            {/* Values */}
            <div style={{ background: '#ffffff', padding: '36px', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--shadow-md)', borderTop: '5px solid var(--primary-800)' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'var(--primary-100)', color: 'var(--primary-800)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: '18px' }}>
                <i className="fa-solid fa-gem"></i>
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: '800', color: 'var(--primary-900)', marginBottom: '12px' }}>
                The S - C - T Values
              </h3>
              <ul style={{ listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.8' }}>
                <li><strong style={{ color: 'var(--primary-700)' }}>S — Sacrificial Service:</strong> Unconditional dedication to uplifting marginalized children.</li>
                <li><strong style={{ color: 'var(--accent-600)' }}>C — Competent Commitment:</strong> Professional excellence and evidence-based pedagogy.</li>
                <li><strong style={{ color: 'var(--primary-900)' }}>T — Trust &amp; Transparency:</strong> Absolute accountability in governance and fund utilization.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <i className="fa-solid fa-users"></i> Visionary Leadership
            </div>
            <h2 className="section-title">Meet Our <span>Trustees &amp; Directors</span></h2>
            <p className="section-subtitle">
              Steered by visionary educators and international development specialists with deep grassroots pedigree.
            </p>
          </div>

          <div className="leaders-grid">
            {/* Founder & Chairman */}
            <div className="leader-card">
              <img
                src="https://www.subhadracharitabletrust.org/img/back7.jpg"
                alt="Sj. Jyoti Ranjan Tripathy"
                className="leader-banner-img"
              />
              <div className="leader-body">
                <span className="leader-role-badge">Founder &amp; Chairman</span>
                <h3 className="leader-name">Sj. Jyoti Ranjan Tripathy</h3>
                <p className="leader-qual">
                  B.Tech (Mechanical Engineering), IIT Kharagpur | Educationist &amp; Philanthropist
                </p>
                <p className="leader-bio">
                  After completing his studies at the prestigious Indian Institute of Technology (IIT) Kharagpur and a brief tenure in multinational corporations, Mr. Tripathy pursued his lifelong passion for democratizing higher learning. He founded ‘Vidwan Classes’—which has successfully produced over 1,800 IITians, 5,000 NIT/BITS graduates, and top NEET qualifiers.
                </p>
                <p className="leader-bio">
                  He went on to establish Cohen International School, a 10-acre CBSE campus near IIT Bhubaneswar, and founded the statewide Science Movement. In addition to chairing Subhadra Charitable Trust, he serves as Director of OPTTRI and Secretary of NIMER.
                </p>
                <div className="leader-quote-box">
                  “When we empower an underprivileged child with quality education and scientific curiosity, we change the trajectory of an entire generation.”
                </div>
              </div>
            </div>

            {/* Programme Director */}
            <div className="leader-card">
              <img
                src="https://www.subhadracharitabletrust.org/img/back8.jpg"
                alt="Mrs. Minakshi Tripathy"
                className="leader-banner-img"
              />
              <div className="leader-body">
                <span className="leader-role-badge">Programme Director</span>
                <h3 className="leader-name">Mrs. Minakshi Tripathy</h3>
                <p className="leader-qual">
                  M.A. Political Science (Utkal University), MARD (IGNOU) | South Asia Associate (Traidcraft UK)
                </p>
                <p className="leader-bio">
                  An accomplished development professional with over 24 years of managerial and leadership experience in livelihoods, nutrition, WASH, and education. Prior to joining SCT, she served with distinction at PRADAN, The World Bank, UNICEF, and Ernst &amp; Young LLP.
                </p>
                <p className="leader-bio">
                  She represented India at the South Asia-US Exchange Program on Ending Domestic Violence in New York and San Francisco. At SCT, she orchestrates program strategy, grant compliance, and large-scale public sector partnerships with state departments of Odisha and Jharkhand.
                </p>
                <div className="leader-quote-box">
                  “True empowerment requires compassionate listening, rigorous monitoring, and building grassroots ownership for long-term sustainability.”
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statutory Compliances & Accreditations */}
      <section className="section-padding" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag gold">
              <i className="fa-solid fa-certificate"></i> Good Governance
            </div>
            <h2 className="section-title">Statutory <span>Accreditations &amp; Registrations</span></h2>
            <p className="section-subtitle">
              Subhadra Charitable Trust adheres to the highest benchmarks of transparency and statutory compliance in India.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            <div style={{ background: '#ffffff', padding: '24px', borderRadius: 'var(--border-radius-md)', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
              <i className="fa-solid fa-stamp" style={{ fontSize: '2rem', color: 'var(--primary-600)', marginBottom: '12px' }}></i>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '6px' }}>Registered Trust</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Registered under Indian Trusts Act, 1882 in Bhubaneswar, Odisha (2011).</p>
            </div>

            <div style={{ background: '#ffffff', padding: '24px', borderRadius: 'var(--border-radius-md)', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
              <i className="fa-solid fa-file-shield" style={{ fontSize: '2rem', color: 'var(--accent-500)', marginBottom: '12px' }}></i>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '6px' }}>Section 80G Certified</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>All donor contributions enjoy 50% tax deductions under Income Tax Act.</p>
            </div>

            <div style={{ background: '#ffffff', padding: '24px', borderRadius: 'var(--border-radius-md)', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
              <i className="fa-solid fa-handshake" style={{ fontSize: '2rem', color: 'var(--primary-700)', marginBottom: '12px' }}></i>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '6px' }}>CSR-1 Registered</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Registered with the Ministry of Corporate Affairs (MCA) for CSR partnerships.</p>
            </div>

            <div style={{ background: '#ffffff', padding: '24px', borderRadius: 'var(--border-radius-md)', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
              <i className="fa-solid fa-building-columns" style={{ fontSize: '2rem', color: 'var(--primary-800)', marginBottom: '12px' }}></i>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '6px' }}>NITI Aayog Darpan</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Enrolled on the Government of India NGO-Darpan national portal.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
