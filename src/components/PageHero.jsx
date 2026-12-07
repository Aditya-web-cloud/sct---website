import React from 'react';
import { Link } from 'react-router-dom';

export default function PageHero({ title, highlight, subtitle, tag, breadcrumbs = [] }) {
  return (
    <section className="page-hero animate-fade-in">
      <div className="container page-hero-inner">
        {breadcrumbs.length > 0 && (
          <div className="breadcrumbs">
            <Link to="/"><i className="fa-solid fa-house"></i> Home</Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <span>/</span>
                {crumb.link ? (
                  <Link to={crumb.link}>{crumb.label}</Link>
                ) : (
                  <span>{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {tag && (
          <div className="section-tag gold" style={{ marginBottom: '16px' }}>
            {tag}
          </div>
        )}

        <h1 className="page-hero-title">
          {title} {highlight && <span>{highlight}</span>}
        </h1>

        {subtitle && (
          <p className="page-hero-subtitle">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
