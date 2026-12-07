import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const HERO_BANNERS = [
  'https://www.subhadracharitabletrust.org/img/slider/banner-1.jpeg',
  'https://www.subhadracharitabletrust.org/img/slider/banner-2.jpeg',
  'https://www.subhadracharitabletrust.org/img/slider/konark-sun-temple-banner.png',
  'https://www.subhadracharitabletrust.org/img/slider/sdi-bhubaneswar-exposure-banner.png',
  'https://www.subhadracharitabletrust.org/img/slider/niser-bhubaneswar-exposure-banner.png',
  'https://www.subhadracharitabletrust.org/img/slider/iit-bhubaneswar-semiconductor-banner.png',
  'https://www.subhadracharitabletrust.org/img/slider/nuclear-science-kolkata-banner.png',
  'https://www.subhadracharitabletrust.org/img/slider/maritime-aviation-heritage-banner.png',
  'https://www.subhadracharitabletrust.org/img/slider/iim-calcutta-exposure-banner.png',
  'https://www.subhadracharitabletrust.org/img/slider/chairman-felicitation-saha-institute-banner.png'
];

const HOME_CAUSES = [
  {
    id: 1,
    title: 'Holistic Care for Children',
    sdg: 'SDG 4: Quality Education',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-one.jpg',
    desc: 'Imbibed with SDG 4 on ‘quality education’, SCT focuses on children\'s education with utmost priority, foundational learning, and pedagogy.',
    amount: 1500
  },
  {
    id: 2,
    title: 'Health & nutrition Causes',
    sdg: 'SDG 3: Good Health & Well-being',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-two.jpg',
    desc: 'Focusing on SDG 3, the Trust has the target to work on health intervention aspects, medical camps, and micro-nutrient nutrition.',
    amount: 1000
  },
  {
    id: 3,
    title: 'Livelihood & capacity building',
    sdg: 'SDG 10: Reduced Inequalities',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-three.jpg',
    desc: 'Driven by SDG 10 on ‘reduced inequalities’, we are planning to work on livelihood and capacity building for vulnerable communities.',
    amount: 2500
  },
  {
    id: 4,
    title: 'Women empowerment',
    sdg: 'SDG 5: Gender Equality',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-4.jpg',
    desc: 'In all its associations and institutions, SCT provides equal rights and opportunities for girl children and women through self-help groups.',
    amount: 2000
  },
  {
    id: 5,
    title: 'Skill & entrepreneurship development',
    sdg: 'SDG 8: Decent Work',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-5.jpg',
    desc: 'We are planning to work towards providing skill training for the youths, considering the situation of employment in the state.',
    amount: 3000
  },
  {
    id: 6,
    title: 'Environment, Technology & Sustainability',
    sdg: 'SDG 11 & 13: Climate Action',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-6.jpg',
    desc: 'SCT is committed to a better habitat. We work towards creating sustainable communities, tree plantation drives, and renewable energy.',
    amount: 1000
  },
  {
    id: 7,
    title: 'Water, Sanitation & Hygiene',
    sdg: 'SDG 6: Clean Water & Sanitation',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-7.jpg',
    desc: 'SDG 6 on ‘clean water & sanitation’ has been the guiding factor for SCT for working towards providing clean water and sanitation to children.',
    amount: 2500
  },
  {
    id: 8,
    title: 'Emergency relief',
    sdg: 'SDG 1 & 2: Zero Hunger',
    image: 'https://www.subhadracharitabletrust.org/img/couses/couses-8.jpg',
    desc: 'We aim at ‘no poverty’ and ‘zero hunger’, working towards providing basic food, clothing, and sustenance during floods and cyclones.',
    amount: 5000
  }
];

export default function Home({ onOpenDonate }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeWingTab, setActiveWingTab] = useState('cohen');

  // Automatic continuous slideshow - smoothly advances every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_BANNERS.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length);
  };

  return (
    <div className="home-page animate-fade-in">
      {/* ==========================================================================
          CLEAN HERO BANNER SECTION (Photos preserved, writings removed)
          ========================================================================== */}
      <section className="clean-hero-section">
        <div className="clean-slider-container">
          {HERO_BANNERS.map((bannerUrl, idx) => (
            <div
              key={idx}
              className={`clean-slide-item ${idx === currentSlide ? 'active' : ''}`}
            >
              <img
                src={bannerUrl}
                alt={`Subhadra Charitable Trust Banner ${idx + 1}`}
                className="clean-hero-img"
              />
            </div>
          ))}

          {/* Navigation Arrows */}
          <button
            type="button"
            className="clean-slider-arrow prev"
            onClick={prevSlide}
            aria-label="Previous Banner"
          >
            <i className="fa-solid fa-chevron-left"></i>
          </button>

          <button
            type="button"
            className="clean-slider-arrow next"
            onClick={nextSlide}
            aria-label="Next Banner"
          >
            <i className="fa-solid fa-chevron-right"></i>
          </button>

          {/* Pagination Indicators */}
          <div className="clean-slider-dots">
            {HERO_BANNERS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`clean-dot ${idx === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================================================
          IMPACT STATS STRIP
          ========================================================================== */}
      <section className="impact-strip-section">
        <div className="container">
          <div className="impact-strip-card">
            <div className="impact-strip-item">
              <div className="impact-icon-box">
                <i className="fa-solid fa-school-circle-check"></i>
              </div>
              <div>
                <div className="impact-count">24,000+</div>
                <div className="impact-label">Government Schools Reached</div>
              </div>
            </div>

            <div className="impact-strip-item gold">
              <div className="impact-icon-box">
                <i className="fa-solid fa-graduation-cap"></i>
              </div>
              <div>
                <div className="impact-count">2,000,000+</div>
                <div className="impact-label">Students Empowered in Odisha</div>
              </div>
            </div>

            <div className="impact-strip-item">
              <div className="impact-icon-box">
                <i className="fa-solid fa-map-location-dot"></i>
              </div>
              <div>
                <div className="impact-count">15 Districts</div>
                <div className="impact-label">Statewide Footprint &amp; Reach</div>
              </div>
            </div>

            <div className="impact-strip-item gold">
              <div className="impact-icon-box">
                <i className="fa-solid fa-award"></i>
              </div>
              <div>
                <div className="impact-count">1,800+</div>
                <div className="impact-label">IIT Scholars &amp; Mentored Youths</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          OUR CAUSES SECTION (From original website)
          ========================================================================== */}
      <section className="section-padding causes-section" id="causes-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag gold">
              <i className="fa-solid fa-hand-holding-heart"></i> Our Mission in Action
            </div>
            <h2 className="section-title">OUR <span>CAUSES</span></h2>
            <p className="section-subtitle">
              our charity paves a way for the underprivileged to dream and hope for a better future
            </p>
          </div>

          <div className="causes-grid">
            {HOME_CAUSES.map((cause) => (
              <div key={cause.id} className="cause-card">
                <div className="cause-img-box">
                  <img src={cause.image} alt={cause.title} />
                  <span className="cause-sdg-tag">{cause.sdg}</span>
                </div>

                <div className="cause-body">
                  <h3 className="cause-title">{cause.title}</h3>
                  <p className="cause-desc">{cause.desc}</p>

                  <div className="cause-footer">
                    <button
                      type="button"
                      className="btn btn-gold"
                      style={{ padding: '8px 18px', fontSize: '0.85rem' }}
                      onClick={() => onOpenDonate && onOpenDonate(cause.amount)}
                    >
                      <i className="fa-solid fa-heart pulse-heart"></i>
                      <span>Donate</span>
                    </button>

                    <Link to="/causes" className="cause-btn-text">
                      <span>Read More</span>
                      <i className="fa-solid fa-chevron-right" style={{ fontSize: '0.75rem' }}></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/causes" className="btn btn-primary" style={{ padding: '15px 36px', fontSize: '1rem' }}>
              <span>View In-Depth Cause Portfolios</span>
              <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          ABOUT TEASER & SCT VALUES
          ========================================================================== */}
      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="about-grid">
            {/* Left Media */}
            <div style={{ position: 'relative' }}>
              <img
                src="https://www.subhadracharitabletrust.org/img/about/about-image.jpg"
                alt="Children in classroom with SCT"
                style={{ width: '100%', height: 'auto', aspectRatio: '4 / 3', maxHeight: '460px', objectFit: 'cover', objectPosition: 'center', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--shadow-lg)', display: 'block' }}
              />
              <div style={{
                position: 'absolute',
                bottom: '-25px',
                right: '-20px',
                background: '#ffffff',
                padding: '20px 24px',
                borderRadius: 'var(--border-radius-md)',
                boxShadow: 'var(--shadow-xl)',
                border: '1px solid rgba(15,88,53,0.12)',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                maxWidth: '300px'
              }}>
                <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: 'var(--accent-100)', color: 'var(--accent-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
                  <i className="fa-solid fa-handshake-angle"></i>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: '700', color: 'var(--primary-900)' }}>13+ Years of Service</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Registered in 2011, headquartered in Bhubaneswar.</p>
                </div>
              </div>
            </div>

            {/* Right Text & Core Values */}
            <div>
              <div className="section-tag">
                <i className="fa-solid fa-seedling"></i> About Subhadra Charitable Trust
              </div>
              <h2 className="section-title">
                Enriching Lives with <span>Tenacious Interventions</span>
              </h2>
              <p className="section-subtitle" style={{ marginBottom: '18px' }}>
                Founded by dedicated social and educational enthusiasts of Odisha, Subhadra Charitable Trust (SCT) prioritizes scalable socioeconomic development for vulnerable and underprivileged communities.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '24px' }}>
                Guided by the United Nations Sustainable Development Goals (SDGs), we operate specialized educational institutions, science movement workshops, teacher training institutes, and emergency relief programs.
              </p>

              {/* The SCT Values */}
              <div className="values-grid">
                <div className="value-card">
                  <span className="value-letter">S</span>
                  <h4>Sacrificial Service</h4>
                  <p>Selfless dedication to uplifting rural communities, schools, and children in need.</p>
                </div>
                <div className="value-card">
                  <span className="value-letter">C</span>
                  <h4>Competent Commitment</h4>
                  <p>Professional excellence in educational pedagogy, curriculum, and grant stewardship.</p>
                </div>
                <div className="value-card">
                  <span className="value-letter">T</span>
                  <h4>Trust &amp; Transparency</h4>
                  <p>Upholding absolute accountability and governance in every program we operate.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Link to="/about" className="btn btn-primary">
                  <span>Read Full History &amp; Team</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </Link>
                <Link to="/wings" className="btn btn-outline">
                  <span>Explore Academic Wings</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          FLAGSHIP BENCHMARK BANNER (LRP & PM SHRI)
          ========================================================================== */}
      <section className="section-padding" style={{ background: 'var(--dark-bg)', color: '#ffffff' }}>
        <div className="container">
          <div className="flagship-banner-card">
            <div className="flagship-grid">
              <div>
                <div className="flagship-badge">
                  <i className="fa-solid fa-landmark"></i> Government of Odisha &amp; Jharkhand Benchmark
                </div>
                <h2 className="flagship-title">
                  Learning Recovery Program &amp; <span>PM SHRI 2026</span>
                </h2>
                <p className="flagship-text">
                  In an unprecedented achievement with OSEPA (Ministry of Mass Education, Govt of Odisha), SCT bridged pandemic learning gaps across 24,000 schools and 2,000,000+ students across 15 districts within 3 months.
                </p>

                <div className="flagship-features">
                  <div className="flagship-feat-item">
                    <i className="fa-solid fa-school"></i>
                    <span>24,000 Govt Schools</span>
                  </div>
                  <div className="flagship-feat-item">
                    <i className="fa-solid fa-user-graduate"></i>
                    <span>20 Lakh Students</span>
                  </div>
                  <div className="flagship-feat-item">
                    <i className="fa-solid fa-chalkboard-user"></i>
                    <span>Teacher Training Modules</span>
                  </div>
                  <div className="flagship-feat-item">
                    <i className="fa-solid fa-bus"></i>
                    <span>PM SHRI Exposure Visits</span>
                  </div>
                </div>

                <Link to="/programs" className="btn btn-gold">
                  <i className="fa-solid fa-book-open"></i>
                  <span>Explore Program Case Studies</span>
                </Link>
              </div>

              <div>
                <img
                  src="https://www.subhadracharitabletrust.org/img/slider/sdi-bhubaneswar-exposure-banner.png"
                  alt="Skill Development Institute Bhubaneswar Exposure"
                  className="flagship-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          WINGS & ASSOCIATIONS TABS PREVIEW
          ========================================================================== */}
      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">
              <i className="fa-solid fa-network-wired"></i> Ecosystem of Excellence
            </div>
            <h2 className="section-title">Our Wings &amp; <span>Associations</span></h2>
            <p className="section-subtitle">
              Subhadra Charitable Trust nurtures specialized institutions dedicated to primary schooling, competitive entrance coaching, science movements, and mathematical research.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="wings-tabs-nav">
            <button
              className={`wings-tab-btn ${activeWingTab === 'cohen' ? 'active' : ''}`}
              onClick={() => setActiveWingTab('cohen')}
            >
              <i className="fa-solid fa-school"></i> Cohen International School
            </button>
            <button
              className={`wings-tab-btn ${activeWingTab === 'vidwan' ? 'active' : ''}`}
              onClick={() => setActiveWingTab('vidwan')}
            >
              <i className="fa-solid fa-graduation-cap"></i> Vidwan Classes
            </button>
            <button
              className={`wings-tab-btn ${activeWingTab === 'science' ? 'active' : ''}`}
              onClick={() => setActiveWingTab('science')}
            >
              <i className="fa-solid fa-atom"></i> Science Movement
            </button>
            <button
              className={`wings-tab-btn ${activeWingTab === 'opttri' ? 'active' : ''}`}
              onClick={() => setActiveWingTab('opttri')}
            >
              <i className="fa-solid fa-chalkboard-user"></i> OPTTRI Teachers Institute
            </button>
          </div>

          {/* Tab Content Card */}
          <div className="wing-card-box">
            {activeWingTab === 'cohen' && (
              <>
                <div className="wing-details">
                  <span className="wing-tag">Day-Boarding &amp; Residential K-12</span>
                  <h3>Cohen International School</h3>
                  <p>
                    Spread across a sprawling 10-acre campus near IIT Bhubaneswar, Cohen International School is a CBSE-affiliated institution designed to combine academic rigor, ethical values, and holistic development from kindergarten through Grade 12.
                  </p>
                  <ul className="wing-highlights">
                    <li><i className="fa-solid fa-circle-check"></i> Advanced robotics, science, and AI computer laboratories</li>
                    <li><i className="fa-solid fa-circle-check"></i> Integrated coaching for IIT-JEE, NEET, and Olympiads</li>
                    <li><i className="fa-solid fa-circle-check"></i> Expansive athletic infrastructure and residential amenities</li>
                  </ul>
                  <Link to="/wings" className="btn btn-primary">
                    <span>Learn More About Cohen</span>
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                </div>
                <div className="wing-media">
                  <img src="https://www.subhadracharitabletrust.org/img/slider/banner-2.jpeg" alt="Cohen School" />
                </div>
              </>
            )}

            {activeWingTab === 'vidwan' && (
              <>
                <div className="wing-details">
                  <span className="wing-tag">IIT-JEE &amp; Medical Training</span>
                  <h3>Vidwan Classes &amp; Publications</h3>
                  <p>
                    Founded by IIT Kharagpur alumnus Sj. Jyoti Ranjan Tripathy, Vidwan Classes has guided more than 1,800 IITians, 5,000 NIT/BITS graduates, and top NEET doctors into premier institutions of the country.
                  </p>
                  <ul className="wing-highlights">
                    <li><i className="fa-solid fa-circle-check"></i> High-caliber mentorship from IIT alumni</li>
                    <li><i className="fa-solid fa-circle-check"></i> In-house publication of concept books &amp; workbooks</li>
                    <li><i className="fa-solid fa-circle-check"></i> Subsidized scholarships for rural meritorious students</li>
                  </ul>
                  <Link to="/wings" className="btn btn-primary">
                    <span>Explore Vidwan Classes</span>
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                </div>
                <div className="wing-media">
                  <img src="https://www.subhadracharitabletrust.org/img/slider/iit-bhubaneswar-semiconductor-banner.png" alt="Vidwan Classes" />
                </div>
              </>
            )}

            {activeWingTab === 'science' && (
              <>
                <div className="wing-details">
                  <span className="wing-tag">Grassroots Curiosity</span>
                  <h3>Science Movement</h3>
                  <p>
                    Connecting top national scientists, Bhatnagar Awardees, and university professors with rural school children through live demonstrations, planetarium workshops, and STEM experiments.
                  </p>
                  <ul className="wing-highlights">
                    <li><i className="fa-solid fa-circle-check"></i> Hands-on scientific kits distributed to rural classrooms</li>
                    <li><i className="fa-solid fa-circle-check"></i> Guest lectures by scientists from BARC, TIFR, and IISc</li>
                    <li><i className="fa-solid fa-circle-check"></i> Science congress &amp; math Olympiad competitions</li>
                  </ul>
                  <Link to="/wings" className="btn btn-primary">
                    <span>Explore Science Movement</span>
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                </div>
                <div className="wing-media">
                  <img src="https://www.subhadracharitabletrust.org/img/slider/nuclear-science-kolkata-banner.png" alt="Science Movement" />
                </div>
              </>
            )}

            {activeWingTab === 'opttri' && (
              <>
                <div className="wing-details">
                  <span className="wing-tag">Teacher Empowerment</span>
                  <h3>Odisha Primary Teacher’s Training &amp; Research Institute</h3>
                  <p>
                    Upskilling primary school educators through experiential pedagogies, child psychology, diagnostic literacy assessments, and low-cost teaching-learning materials (TLMs).
                  </p>
                  <ul className="wing-highlights">
                    <li><i className="fa-solid fa-circle-check"></i> Continuous professional development workshops</li>
                    <li><i className="fa-solid fa-circle-check"></i> Early grade reading &amp; numeracy remediation modules</li>
                    <li><i className="fa-solid fa-circle-check"></i> Impacting thousands of teachers across all 30 districts</li>
                  </ul>
                  <Link to="/wings" className="btn btn-primary">
                    <span>Explore OPTTRI Institute</span>
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                </div>
                <div className="wing-media">
                  <img src="https://www.subhadracharitabletrust.org/img/slider/niser-bhubaneswar-exposure-banner.png" alt="Teacher training" />
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ==========================================================================
          CTA STRIP
          ========================================================================== */}
      <section style={{ padding: '70px 0', background: 'linear-gradient(135deg, var(--primary-800) 0%, var(--primary-900) 100%)', color: '#ffffff', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.4rem', fontWeight: '800', marginBottom: '14px' }}>
            Be The Catalyst of Hope For a Rural Child
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#cbd5e1', marginBottom: '28px', lineHeight: '1.7' }}>
            Your support provides vital learning supplies, scientific exposure, nutritional support, and clean water. All donations are 50% tax exempt under Section 80G.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/donate" className="btn btn-gold" style={{ padding: '16px 36px', fontSize: '1.05rem' }}>
              <i className="fa-solid fa-heart pulse-heart"></i>
              <span>Donate Now Online</span>
            </Link>
            <Link to="/contact" className="btn btn-glass" style={{ padding: '16px 32px' }}>
              <i className="fa-solid fa-handshake"></i>
              <span>Partner With Us / CSR</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
