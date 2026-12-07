import React from 'react';
import PageHero from '../components/PageHero';

import wingCohen from '../assets/wings/wing_cohen.jpg';
import wingVidwan from '../assets/wings/wing_vidwan.jpg';
import wingScience from '../assets/wings/wing_science.jpg';
import wingOpttri from '../assets/wings/wing_opttri.jpg';
import wingNimer from '../assets/wings/wing_nimer.jpg';
import wingPublications from '../assets/wings/wing_publications.jpg';

const WINGS_LIST = [
  {
    id: 'cohen',
    name: 'Cohen International School',
    tag: 'CBSE Affiliated K-12 Institution',
    image: wingCohen,
    bannerTitle: 'Holistic Development of the Vulnerable & Underprivileged',
    bannerQuote: 'The Trust has been prioritizing various effective & efficient socio-economic development programs over the years, guided & inspired by the United Nations Sustainable Development Goals (SDGs).',
    description: 'Cohen International School is a flagship educational venture founded under the aegis of Subhadra Charitable Trust. Spread across an expansive 10-acre green campus adjacent to IIT Bhubaneswar, the institution provides state-of-the-art day-boarding and residential facilities with classes from LKG to 12th.',
    features: [
      'CBSE curriculum integrated with Olympiad and competitive entrance foundations',
      'Cutting-edge Physics, Chemistry, Biology, and Robotics/AI innovation labs',
      'Extensive sports complexes, swimming arena, and holistic cultural arts',
      'Affordable fee structures and extensive rural scholarships'
    ],
    externalUrl: 'https://www.subhadracharitabletrust.org/cohen-sch.php'
  },
  {
    id: 'vidwan',
    name: 'Vidwan Classes',
    tag: 'Premier IIT-JEE & Medical Coaching',
    image: wingVidwan,
    bannerTitle: 'Discovering the Future of Semiconductor Technology!',
    bannerQuote: 'An exciting educational exposure visit to IIT Bhubaneswar, inspiring young minds to explore science, technology, and innovation.',
    description: 'Vidwan Classes is one of Eastern India’s most celebrated competitive coaching institutes. Founded by IIT Kharagpur alumnus Sj. Jyoti Ranjan Tripathy, it has mentored over 1,800 IITians, 5,000+ NIT and BITS graduates, and 80+ top NEET medical qualifiers.',
    features: [
      'Comprehensive mentorship led by experienced IIT & Medical educators',
      'Personalized doubt-clearing sessions and rigorous test analytical software',
      'Free scholarship batches for meritorious students from economically weaker sections',
      'Classrooms equipped with modern digital smart boards and high-yield study material'
    ],
    externalUrl: 'https://www.subhadracharitabletrust.org/vidwan-classes.php'
  },
  {
    id: 'science',
    name: 'Science Movement',
    tag: 'Demystifying Science for Grassroots Children',
    image: wingScience,
    bannerTitle: 'Exploring the World of Nuclear Science!',
    bannerQuote: 'PM SHRI students from Jharkhand gained valuable insights into accelerator technology and advanced scientific research during their educational exposure visit to the Saha Institute of Nuclear Physics, Kolkata.',
    description: 'A transformative flagship program dedicated to igniting scientific curiosity in school children. Science Movement connects eminent Indian scientists, Bhatnagar Award winners, and professors with students in semi-urban and rural schools through interactive live experiments and workshops.',
    features: [
      'Hands-on experimental science kits distributed to rural government schools',
      'Interactive mobile astronomy and telescope sky-watching sessions',
      'State-level Children Science Congress & Innovation Exhibitions',
      'Mentorship by scientists from BARC, TIFR, IISc, NISER, and IITs'
    ],
    externalUrl: 'https://www.subhadracharitabletrust.org/science.php'
  },
  {
    id: 'opttri',
    name: 'Odisha Primary Teacher’s Training & Research Institute (OPTTRI)',
    tag: 'Educator Pedagogical Excellence',
    image: wingOpttri,
    bannerTitle: 'Learning Beyond Classrooms, Exploring Beyond Boundaries!',
    bannerQuote: 'PM SHRI students experience an inspiring educational journey at Pathani Samanta Auditorium, NISER, Bhubaneswar.',
    description: 'OPTTRI focuses on transforming primary school education by empowering the educators themselves. By refining teaching methodologies, classroom management, diagnostic assessments, and activity-based learning, OPTTRI builds a robust foundation for early grade numeracy and literacy.',
    features: [
      'Teacher training programs aligned with National Education Policy (NEP 2020)',
      'Designing low-cost and no-cost Teaching-Learning Materials (TLMs)',
      'Pedagogical research into remediation of foundational learning deficits',
      'Master Trainer workshops across all districts of Odisha'
    ],
    externalUrl: 'https://www.subhadracharitabletrust.org/opttri.php'
  },
  {
    id: 'nimer',
    name: 'National Institution of Mathematical Education & Research (NIMER)',
    tag: 'Fostering Deep Mathematical Curiosity',
    image: wingNimer,
    bannerTitle: 'A Proud Moment of Recognition and Honour!',
    bannerQuote: 'Felicitation of Sj. Jyoti Ranjan Tripathy, Chairman, by the Director of the Saha Institute of Nuclear Physics, Kolkata.',
    description: 'NIMER is dedicated to eradicating math phobia among children through recreational puzzles, conceptual geometry, and mathematical circles. It prepares high-potential young scholars for state, national, and international mathematical competitions.',
    features: [
      'Conducting interactive Mathematics Circle Workshops across schools',
      'Special coaching for RMO, INMO, and national talent search examinations',
      'Developing innovative game-based math modules for primary and middle schoolers',
      'Lectures by eminent mathematicians and research scholars'
    ],
    externalUrl: 'https://www.subhadracharitabletrust.org/nimer.php'
  },
  {
    id: 'publications',
    name: 'Vidwan Publications & Knowledge Associates',
    tag: 'High-Yield Academic Publishing',
    image: wingPublications,
    bannerTitle: 'Exploring India’s Maritime and Aviation Heritage',
    bannerQuote: 'PM SHRI students enjoyed an enriching exposure visit, discovering the legacy of Indian maritime aviation and learning about aircraft technology and aviation history.',
    description: 'Our in-house publication division authors, designs, and distributes specialized concept manuals, question banks, and student workbooks that make complex science and math accessible to learners across diverse linguistic and socioeconomic contexts.',
    features: [
      'Printed and delivered workbooks for 20,00,000+ students during the LRP project',
      'Bilingual learning material simplified for rural primary students',
      'Concept manuals created in collaboration with senior pedagogical researchers',
      'Free distribution of study aids in underprivileged government schools'
    ],
    externalUrl: 'https://www.subhadracharitabletrust.org/vidwan-publications.php'
  }
];

export default function Wings() {
  return (
    <div className="wings-page animate-fade-in">
      <PageHero
        tag="Integrated Institutional Network"
        title="Our Wings &amp;"
        highlight="Specialized Associations"
        subtitle="Discover our network of academic campuses, teacher research centers, scientific movements, and publishing divisions driving educational equity across India."
        breadcrumbs={[{ label: 'Our Wings' }]}
      />

      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
            {WINGS_LIST.map((wing, index) => {
              const isEven = index % 2 === 1;
              return (
                <div
                  key={wing.id}
                  id={wing.id}
                  className={`wing-card-box ${isEven ? 'reverse' : ''}`}
                >
                  {isEven && (
                    <div className="wing-media">
                      <img
                        src={wing.image}
                        alt={wing.name}
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="wing-details">
                    <span className="wing-tag">{wing.tag}</span>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.85rem', fontWeight: '800', color: 'var(--primary-900)', marginBottom: '14px' }}>
                      {wing.name}
                    </h3>

                    {/* Banner writing included directly in card contents */}
                    <div className="wing-banner-callout">
                      <div className="wing-callout-title">
                        <i className="fa-solid fa-quote-left"></i>
                        <span>{wing.bannerTitle}</span>
                      </div>
                      <p className="wing-callout-text">{wing.bannerQuote}</p>
                    </div>

                    <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: '1.7', marginBottom: '20px' }}>
                      {wing.description}
                    </p>

                    <h4 style={{ fontSize: '0.92rem', fontWeight: '700', color: 'var(--primary-800)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' }}>
                      Key Highlights &amp; Facilities:
                    </h4>
                    <ul className="wing-highlights">
                      {wing.features.map((feat, idx) => (
                        <li key={idx}>
                          <i className="fa-solid fa-circle-check"></i>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={wing.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                      style={{ marginTop: '10px' }}
                    >
                      <span>Explore Official Portal</span>
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                  </div>

                  {!isEven && (
                    <div className="wing-media">
                      <img
                        src={wing.image}
                        alt={wing.name}
                        loading="lazy"
                      />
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
