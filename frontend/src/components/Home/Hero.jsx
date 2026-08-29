import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-grid-bg"></div> {/* ← grid animation layer */}
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">Welcome to Shahid AI</div>
          <h1 className="hero-title">
            Learn <span className="highlight">AI & Software</span> Engineering
          </h1>
          <p className="hero-subtitle">
            Master modern technologies, build real‑world projects, and get placed in top companies.
          </p>

          <div className="hero-tagline">
            <span className="tagline-icon">⚡</span>
            Learn deeply &amp; stay ahead of the pack
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Live Courses</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">2k+</span>
              <span className="stat-label">Students Trained</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">92%</span>
              <span className="stat-label">Placement Rate</span>
            </div>
          </div>

          <div className="hero-actions">
            <Link to="/courses" className="btn btn-primary btn-large">Explore Courses →</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;