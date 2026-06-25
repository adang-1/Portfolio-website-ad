import React from 'react';
import { LinkedInLogo, EmailLogo, PhoneLogo } from './BrandLogos';
import profileImage from '../assets/ad-profile2.png';

const Hero = () => {
  const tags = [
    "Enterprise B2B SaaS",
    "Strategic Alliances",
    "APAC GTM",
    "AI-Driven CX",
    "C-Level Engagement",
    "6 Sub-Regions",
  ];

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      const offsetTop = target.offsetTop;
      window.scrollTo({
        top: offsetTop - 70,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home">
      <div className="hero-grid-bg"></div>
      <div className="hero-glow-bg"></div>
      <div className="hero-inner">
        <div className="reveal delay-1">
          <p className="hero-eyebrow">APAC Sales Leader · 25+ Years</p>
          <h1 className="hero-name">
            Aditya<br />
            <span className="acc">Dang</span>.
          </h1>
          <p className="hero-title">
            Director, Alliance &amp; GTM &nbsp;/&nbsp;Enterprise SaaS &nbsp;|&nbsp; APAC
          </p>

          <div className="hero-stat">
            <div className="stat-card-num-style">
              <span className="metric-currency">$</span>10M+
            </div>
            <div className="lbl">
              Annual APAC Revenue Target <br></br>
              Consistently Delivered YoY Growth
            </div>
          </div>

          <div className="hero-tags-inline">
            {tags.map((tag, i) => (
              <React.Fragment key={i}>
                <span className="hero-tag-text">{tag}</span>
                {i < tags.length - 1 && <span className="hero-tag-sep" aria-hidden="true"></span>}
              </React.Fragment>
            ))}
          </div>

          <div className="hero-actions">
            <a 
              href="#experience" 
              onClick={(e) => handleScrollTo(e, 'experience')} 
              className="btn-primary"
            >
              View Experience &#8594;
            </a>
            <a 
              href="#contact" 
              onClick={(e) => handleScrollTo(e, 'contact')} 
              className="btn-ghost"
            >
              Get in Touch
            </a>
          </div>

          <div className="hero-socials">
            <a 
              href="https://www.linkedin.com/in/aditya-dang" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon-btn linkedin-btn" 
              data-tip="LinkedIn"
            >
              <LinkedInLogo />
            </a>
            <a 
              href="mailto:adityadang@gmail.com" 
              className="social-icon-btn email-btn" 
              data-tip="Email"
            >
              <EmailLogo />
            </a>
            <a 
              href="tel:+6596607805" 
              className="social-icon-btn phone-btn" 
              data-tip="Phone"
            >
              <PhoneLogo />
            </a>
            <div className="social-divider"></div>
            <span style={{ fontSize: '.75rem', fontWeight: 600, color: 'var(--muted)', letterSpacing: '.04em' }}>
              Singapore
            </span>
          </div>
        </div>

        {/* Photo Frame Placeholder */}
        <div className="hero-photo-wrap reveal delay-3">
          <div className="hero-photo-inner">
            <div className="hero-photo-glow"></div>
            <div className="hero-photo-frame">
              <img
                src={profileImage}
                alt="Aditya Dang"
                className="hero-profile-image"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-cue">
        <div className="scroll-cue-line"></div>
      </div>
    </section>
  );
};

export default Hero;
