import React from 'react';
import { ArrowRight } from 'phosphor-react'
;

function HeroSection() {
  return (
    <section className="hero-section d-flex align-items-center py-5">
      <div className="  row align-items-center g-4 g-lg-5">
        <div className="col-lg-7">
          <div className="d-inline-flex align-items-center gap-2 pill-badge mb-4">
           
            Modern portfolio
          </div>

          <p className="eyebrow mb-3">Aryan</p>
          <h1 className="display-4 fw-bold hero-title mb-4">
            Final Year Computer Engineering Student | Full-Stack Developer |
            AI/ML Enthusiast.
          </h1>
          <p className="lead hero-copy mb-4">
            I build thoughtful web experiences with modern frontend tools,
            reliable backend systems, and a growing focus on intelligent
            applications.
          </p>

          <div className="d-flex flex-column flex-sm-row gap-3">
            <a
              href="#projects"
              className="btn btn-info hero-btn-primary d-inline-flex align-items-center justify-content-center gap-2"
            >
              View Featured Project
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="btn btn-outline-light hero-btn-secondary"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="section-shell h-100">
            <div className=" row g-3">
              {[
                ['Projects Focus', 'Full-stack apps with practical impact'],
                ['Preferred Stack', 'React, Node.js, Express, MongoDB'],
                ['Current Interest', 'AI/ML and scalable product design'],
                ['Approach', 'Clean UI, strong UX, maintainable code'],
              ].map(([label, value]) => (
                <div key={label} className="col-sm-6">
                  <div className="info-card h-100">
                    <p className="info-label mb-2">{label}</p>
                    <p className="info-value mb-0">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
