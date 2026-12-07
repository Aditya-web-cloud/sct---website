import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';

import cncWorkshopImg from '../assets/banners/cnc_workshop.jpg';
import iimCalcuttaImg from '../assets/banners/iim_calcutta.jpg';
import konarkTempleImg from '../assets/banners/konark_temple.jpg';
import sdiBhubaneswarImg from '../assets/banners/sdi_bhubaneswar.jpg';
import niserVisitImg from '../assets/wings/wing_opttri.jpg';
import nuclearScienceImg from '../assets/wings/wing_science.jpg';
import maritimeAviationImg from '../assets/wings/wing_publications.jpg';

export default function Programs() {
  return (
    <div className="programs-page animate-fade-in">
      <PageHero
        tag="Landmark Benchmark Projects"
        title="Flagship Programs &amp;"
        highlight="Government Partnerships"
        subtitle="Setting national records in public education implementation, student recovery programs, and premier scientific exposure tours."
        breadcrumbs={[{ label: 'Programs & Benchmark' }]}
      />

      {/* Program 1: LRP */}
      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="flagship-grid">
            <div>
              <div className="section-tag gold">
                <i className="fa-solid fa-trophy"></i> State Benchmark Case Study
              </div>
              <h2 className="section-title">
                Learning Recovery Program <span>(LRP) - Odisha</span>
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.8', marginBottom: '18px' }}>
                In a significant move in implementing high-stakes Government Projects, Subhadra Charitable Trust set a benchmark through the execution of the <strong>Learning Recovery Program (LRP)</strong> of the Odisha School Education Program Authority (OSEPA), Department of School and Mass Education, Government of Odisha.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.8', marginBottom: '22px' }}>
                The LRP was envisioned to bridge profound learning deficits accumulated during COVID-19 school closures for students of Government and Government-aided schools across Odisha. The trust worked relentlessly in <strong>15 districts</strong>, successfully reaching <strong>24,000 schools</strong> and over <strong>2,000,000 students (Grades 3 to 9)</strong> within a stringent period of just 3 months.
              </p>

              <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--primary-900)', marginBottom: '14px' }}>
                Comprehensive Scope of Execution:
              </h4>
              <ul className="wing-highlights" style={{ marginBottom: '24px' }}>
                <li><i className="fa-solid fa-circle-check"></i> <strong>Resource Person &amp; Master Teacher Training:</strong> Preparing thousands of primary and middle school teachers.</li>
                <li><i className="fa-solid fa-circle-check"></i> <strong>Pedagogical Design:</strong> Developing concept manuals and diagnostic learning rubrics.</li>
                <li><i className="fa-solid fa-circle-check"></i> <strong>Mass Publishing &amp; Logistics:</strong> Printing and doorstep delivery of millions of student workbooks down to the block &amp; school level.</li>
                <li><i className="fa-solid fa-circle-check"></i> <strong>Software &amp; Real-time Monitoring:</strong> Digital MIS progress tracking across all blocks.</li>
              </ul>

              <div style={{ background: 'var(--primary-50)', padding: '16px 20px', borderRadius: '8px', borderLeft: '4px solid var(--primary-600)', marginBottom: '24px' }}>
                <span style={{ fontSize: '0.92rem', color: 'var(--primary-900)', fontWeight: '600' }}>
                  Result: Recognized by educational authorities as one of the most successful learning recovery implementations in India, dramatically improving grade-level competencies.
                </span>
              </div>
            </div>

            <div className="banner-media-box">
              <img
                src={cncWorkshopImg}
                alt="LRP Odisha program"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Program 2: PM SHRI JHARKHAND 2026 */}
      <section className="section-padding" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag gold">
              <i className="fa-solid fa-star"></i> Ongoing Initiative 2026
            </div>
            <h2 className="section-title">
              PM SHRI Jharkhand 2026 <span>Exposure Visit Program</span>
            </h2>
            <p className="section-subtitle">
              Broadening Horizons: Connecting thousands of young government school scholars with India’s elite scientific, technical, and management campuses.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
            {/* Tour 1: NISER & IIT */}
            <div style={{ background: '#ffffff', borderRadius: 'var(--border-radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              <div className="program-card-img-box">
                <img
                  src={niserVisitImg}
                  alt="NISER Visit"
                />
              </div>
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary-900)', marginBottom: '8px' }}>
                  NISER &amp; IIT Bhubaneswar Semiconductor Lab
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '14px' }}>
                  Students visited the Pathani Samanta Auditorium and state-of-the-art semiconductor fabrication facilities at IIT Bhubaneswar, interacting with leading research scientists.
                </p>
                <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--primary-600)', background: 'var(--primary-50)', padding: '4px 10px', borderRadius: '4px' }}>
                  Advanced Electronics &amp; Physics
                </span>
              </div>
            </div>

            {/* Tour 2: Nuclear Science Kolkata */}
            <div style={{ background: '#ffffff', borderRadius: 'var(--border-radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              <div className="program-card-img-box">
                <img
                  src={nuclearScienceImg}
                  alt="Nuclear Science Kolkata"
                />
              </div>
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary-900)', marginBottom: '8px' }}>
                  Saha Institute of Nuclear Physics, Kolkata
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '14px' }}>
                  Demystifying nuclear energy, radiation detectors, and particle physics. Students engaged in live demonstrations with senior research fellows.
                </p>
                <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--accent-600)', background: 'var(--accent-100)', padding: '4px 10px', borderRadius: '4px' }}>
                  Nuclear Technology &amp; Research
                </span>
              </div>
            </div>

            {/* Tour 3: IIM Calcutta & Heritage */}
            <div style={{ background: '#ffffff', borderRadius: 'var(--border-radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              <div className="program-card-img-box">
                <img
                  src={iimCalcuttaImg}
                  alt="IIM Calcutta"
                />
              </div>
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary-900)', marginBottom: '8px' }}>
                  IIM Calcutta: Dream Big, Lead Bold
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '14px' }}>
                  Inspiring rural students toward leadership, management sciences, and entrepreneurship through interactive sessions with faculty and postgraduates at IIM Calcutta.
                </p>
                <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--primary-700)', background: 'var(--primary-50)', padding: '4px 10px', borderRadius: '4px' }}>
                  Leadership &amp; Management
                </span>
              </div>
            </div>

            {/* Tour 4: Konark Sun Temple */}
            <div style={{ background: '#ffffff', borderRadius: 'var(--border-radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              <div className="program-card-img-box">
                <img
                  src={konarkTempleImg}
                  alt="Konark Sun Temple"
                />
              </div>
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary-900)', marginBottom: '8px' }}>
                  Konark Heritage &amp; Archaeo-Astronomy
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '14px' }}>
                  Examining ancient Indian architectural geometry, solar sundials, and mathematical alignments at the UNESCO World Heritage Konark Sun Temple.
                </p>
                <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--accent-600)', background: 'var(--accent-100)', padding: '4px 10px', borderRadius: '4px' }}>
                  Architecture &amp; Cultural Heritage
                </span>
              </div>
            </div>

            {/* Tour 5: Skill Development Institute */}
            <div style={{ background: '#ffffff', borderRadius: 'var(--border-radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              <div className="program-card-img-box">
                <img
                  src={sdiBhubaneswarImg}
                  alt="Skill Development Institute"
                />
              </div>
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary-900)', marginBottom: '8px' }}>
                  Skill Development Institute (SDI) Bhubaneswar
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '14px' }}>
                  Introducing industrial robotics, CNC simulation, renewable energy technology, and practical trade trades for senior students.
                </p>
                <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--primary-700)', background: 'var(--primary-50)', padding: '4px 10px', borderRadius: '4px' }}>
                  Technical Skills &amp; Industry 4.0
                </span>
              </div>
            </div>

            {/* Tour 6: Maritime & Aviation */}
            <div style={{ background: '#ffffff', borderRadius: 'var(--border-radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              <div className="program-card-img-box">
                <img
                  src={maritimeAviationImg}
                  alt="Maritime and Aviation"
                />
              </div>
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary-900)', marginBottom: '8px' }}>
                  Maritime &amp; Aviation Heritage of India
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '14px' }}>
                  Exploring historical naval routes, aircraft simulators, and aerospace fundamentals to inspire students to dream about aviation careers.
                </p>
                <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--accent-600)', background: 'var(--accent-100)', padding: '4px 10px', borderRadius: '4px' }}>
                  Aviation &amp; Maritime History
                </span>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/contact" className="btn btn-primary" style={{ padding: '16px 36px' }}>
              <i className="fa-solid fa-handshake"></i>
              <span>Partner With SCT for School Exposure Tours</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
