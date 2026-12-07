import React, { useState } from 'react';
import PageHero from '../components/PageHero';

const GALLERY_IMAGES = [
  {
    id: 1,
    title: 'Learning Recovery Program (LRP) Classroom Session',
    category: 'education',
    categoryLabel: 'Primary Education',
    image: 'https://www.subhadracharitabletrust.org/img/gallery/gallery-one.jpg'
  },
  {
    id: 2,
    title: 'Clean Water & WASH Project Installation',
    category: 'community',
    categoryLabel: 'WASH & Health',
    image: 'https://www.subhadracharitabletrust.org/img/gallery/gallery-two.jpg'
  },
  {
    id: 3,
    title: 'Science Movement Hands-on Experimentation Lab',
    category: 'science',
    categoryLabel: 'Science Movement',
    image: 'https://www.subhadracharitabletrust.org/img/gallery/gallery-three.jpg'
  },
  {
    id: 4,
    title: 'Primary School Foundational Learning Activities',
    category: 'education',
    categoryLabel: 'Primary Education',
    image: 'https://www.subhadracharitabletrust.org/img/gallery/gallery-four.jpg'
  },
  {
    id: 5,
    title: 'Women Self Help Group (SHG) Capacity Workshop',
    category: 'community',
    categoryLabel: 'Women Empowerment',
    image: 'https://www.subhadracharitabletrust.org/img/gallery/gallery-five.jpg'
  },
  {
    id: 6,
    title: 'PM SHRI Students Exposure Tour at NISER Bhubaneswar',
    category: 'exposure',
    categoryLabel: 'Exposure Visits',
    image: 'https://www.subhadracharitabletrust.org/img/gallery/gallery-six.jpg'
  },
  {
    id: 7,
    title: 'Emergency Flood & Cyclone Relief Distribution',
    category: 'community',
    categoryLabel: 'Emergency Relief',
    image: 'https://www.subhadracharitabletrust.org/img/gallery/gallery-seven.jpg'
  },
  {
    id: 8,
    title: 'Statewide Mathematics Circle Interactive Problem Solving',
    category: 'science',
    categoryLabel: 'Math Olympiad',
    image: 'https://www.subhadracharitabletrust.org/img/gallery/gallery-eight.jpg'
  },
  {
    id: 9,
    title: 'Semiconductor Fabrication Lab Exposure at IIT Bhubaneswar',
    category: 'exposure',
    categoryLabel: 'Exposure Visits',
    image: 'https://www.subhadracharitabletrust.org/img/slider/iit-bhubaneswar-semiconductor-banner.png'
  },
  {
    id: 10,
    title: 'Hands-on Nuclear Science Demonstration at Saha Institute',
    category: 'science',
    categoryLabel: 'Science Movement',
    image: 'https://www.subhadracharitabletrust.org/img/slider/nuclear-science-kolkata-banner.png'
  },
  {
    id: 11,
    title: 'Heritage & Archaeo-Astronomy Study Tour at Konark Temple',
    category: 'exposure',
    categoryLabel: 'Exposure Visits',
    image: 'https://www.subhadracharitabletrust.org/img/slider/konark-sun-temple-banner.png'
  },
  {
    id: 12,
    title: 'Skill Development Institute (SDI) Industrial Robotics Workshop',
    category: 'exposure',
    categoryLabel: 'Skill Building',
    image: 'https://www.subhadracharitabletrust.org/img/slider/sdi-bhubaneswar-exposure-banner.png'
  }
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const filteredImages = activeCategory === 'all'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  return (
    <div className="gallery-page animate-fade-in">
      <PageHero
        tag="Visual Transformation"
        title="Our Impact &amp;"
        highlight="Activity Gallery"
        subtitle="Memories of classroom smiles, mobile science labs, academic tours, and disaster relief operations across Odisha and Jharkhand."
        breadcrumbs={[{ label: 'Media Gallery' }]}
      />

      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          {/* Category Filter Pills */}
          <div className="gallery-filters">
            <button
              className={`gallery-filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All Moments ({GALLERY_IMAGES.length})
            </button>
            <button
              className={`gallery-filter-btn ${activeCategory === 'science' ? 'active' : ''}`}
              onClick={() => setActiveCategory('science')}
            >
              Science &amp; STEM
            </button>
            <button
              className={`gallery-filter-btn ${activeCategory === 'education' ? 'active' : ''}`}
              onClick={() => setActiveCategory('education')}
            >
              Child Education
            </button>
            <button
              className={`gallery-filter-btn ${activeCategory === 'exposure' ? 'active' : ''}`}
              onClick={() => setActiveCategory('exposure')}
            >
              Exposure Tours
            </button>
            <button
              className={`gallery-filter-btn ${activeCategory === 'community' ? 'active' : ''}`}
              onClick={() => setActiveCategory('community')}
            >
              Relief &amp; Community
            </button>
          </div>

          {/* Photos Grid */}
          <div className="gallery-grid">
            {filteredImages.map((item) => (
              <div
                key={item.id}
                className="gallery-item"
                onClick={() => setSelectedPhoto(item)}
              >
                <img src={item.image} alt={item.title} />
                <div className="gallery-overlay">
                  <span className="gallery-item-tag">{item.categoryLabel}</span>
                  <h4 className="gallery-item-title">{item.title}</h4>
                </div>
                <div className="gallery-zoom-icon">
                  <i className="fa-solid fa-expand"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div className="lightbox-modal" onClick={() => setSelectedPhoto(null)}>
          <button
            className="modal-close-btn"
            style={{ color: '#ffffff', background: 'rgba(255,255,255,0.2)', right: '28px', top: '28px' }}
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close Lightbox"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
          <div className="lightbox-content-wrap" onClick={(e) => e.stopPropagation()}>
            <img src={selectedPhoto.image} alt={selectedPhoto.title} className="lightbox-img" />
            <div className="lightbox-caption">
              {selectedPhoto.title}
              <div style={{ fontSize: '0.82rem', color: 'var(--accent-400)', marginTop: '4px', textTransform: 'uppercase' }}>
                {selectedPhoto.categoryLabel}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
