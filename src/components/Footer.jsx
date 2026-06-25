import React from 'react';
import { LinkedInLogo, EmailLogo, PhoneLogo } from './BrandLogos';

const Footer = () => {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-left">
          <p style={{ fontFamily: 'var(--fd)', fontSize: '1rem', fontWeight: 600, color: 'var(--text)', marginBottom: '.2rem' }}>
            Aditya <span style={{ color: 'var(--accent)' }}>Dang</span>.
          </p>
          <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
            Director, Alliance APAC · Singapore
          </p>
        </div>

        <div className="footer-icons">
          <a 
            href="https://www.linkedin.com/in/aditya-dang" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="footer-icon-btn linkedin-btn" 
            title="LinkedIn"
          >
            <LinkedInLogo />
          </a>
          <a 
            href="mailto:adityadang@gmail.com" 
            className="footer-icon-btn email-btn" 
            title="Email"
          >
            <EmailLogo />
          </a>
          <a 
            href="tel:+6596607805" 
            className="footer-icon-btn phone-btn" 
            title="Phone"
          >
            <PhoneLogo />
          </a>
        </div>

        <div className="footer-right">
          <p>&copy; {new Date().getFullYear()} Aditya Dang. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
