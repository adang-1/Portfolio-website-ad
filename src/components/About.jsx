import React, { useState, useEffect, useRef } from 'react';

import dbsLogo      from '../assets/dbs.png';
import uobLogo      from '../assets/uob.png';
import scbLogo      from '../assets/standard-chartered.png';
import citibankLogo from '../assets/citibank.png';
import ocbcLogo     from '../assets/ocbc.png';

const CountUp = ({ target, duration = 1500, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTimestamp = null;
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(easeProgress * target));
            if (progress < 1) window.requestAnimationFrame(step);
          };
          window.requestAnimationFrame(step);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => { if (elementRef.current) observer.unobserve(elementRef.current); };
  }, [target, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
};

const About = () => {
  const banks = [
    { name: 'DBS Bank',           logo: dbsLogo      },
    { name: 'UOB',                logo: uobLogo      },
    { name: 'Standard Chartered', logo: scbLogo      },
    { name: 'Citibank',           logo: citibankLogo },
    { name: 'OCBC',               logo: ocbcLogo     },
  ];

  const markets = [
    { country: "South East Asia",  role: "ASEAN GTM HQ"      },
    { country: "ANZ",              role: "Key Enterprise SaaS"},
    { country: "India",            role: "R&D & Support"      },
    { country: "Japan",            role: "Alliance Expansion" },
    { country: "North Asia",       role: "BFSI Hub"           },
    { country: "Growth Markets",   role: "Emerging Markets"   },
  ];

  return (
    <section id="about" className="alt-bg">
      <div className="section-inner">
        <div className="section-header reveal">
          <div className="section-label">Executive Profile</div>
          <h2 className="section-title">About Me</h2>
          <div className="section-rule"></div>
        </div>

        <div className="two-col">

          {/* Left — stats + regional footprint */}
          <div className="reveal delay-1">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="num"><CountUp target={25} suffix="+" /></div>
                <div className="slabel">Years in APAC Sales</div>
              </div>
              <div className="stat-card">
                <div className="num">
                  <span className="metric-currency">$</span>
                  <CountUp target={10} suffix="M+" />
                </div>
                <div className="slabel">Annual Revenue Quota</div>
              </div>
              <div className="stat-card">
                <div className="num"><CountUp target={6} /></div>
                <div className="slabel">APAC Markets</div>
              </div>
              <div className="stat-card">
                <div className="num">
                  <span className="metric-currency">$</span>
                  <CountUp target={20} suffix="M+" />
                </div>
                <div className="slabel">Pipeline Managed</div>
              </div>
            </div>

            <div className="about-visual-placeholder">
              <div style={{ textAlign: 'center', padding: '1.2rem 1.5rem', width: '100%' }}>
                <div style={{
                  fontSize: '0.68rem', fontWeight: 700, color: 'var(--accent)',
                  textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '1rem'
                }}>
                  Active Regional Footprint
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.6rem' }}>
                  {markets.map((m, idx) => (
                    <div key={idx} className="market-badge" style={{
                      background: 'rgba(250,247,242,0.03)', border: '1px solid var(--border)',
                      padding: '0.9rem 0.75rem', borderRadius: '8px', transition: 'all 0.25s'
                    }}>
                      <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)' }}>
                        {m.country}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.1rem' }}>
                        {m.role}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right — bio + bank logos */}
          <div className="reveal delay-2">
            <p className="bio">
              Commercially driven <strong>Sales and GTM Executive</strong> with 25+ years of
              leadership across APAC in enterprise software and{' '}
              <em>AI-driven customer experience platforms</em>. Most recently served as{' '}
              <strong>Director, Alliance, APAC and GTM ASEAN</strong> at Verint Systems, Singapore.
            </p>
            <p className="bio">
              I own <strong>$10M+ in regional alliance revenue</strong> across APAC, consistently
              delivering year-on-year growth while expanding partner-led pipelines and accelerating
              enterprise deal velocity across six sub-regions: South East Asia, ANZ, India, Japan,
              North Asia, and growth markets.
            </p>
            <p className="bio">
              Recognised as a <strong>President's Club Winner (FY22)</strong> for exceeding regional
              sales targets by 20%. Known for building high-impact alliance strategies, driving
              subscription and cloud transformation, and scaling enterprise sales motions in complex
              multi-country environments.
            </p>

            {/* Bank logos replacing capabilities grid */}
            <div className="about-bank-logos-wrap">
              <div className="about-bank-logos-label">Top-Tier Customers</div>
              <div className="about-bank-logos-footer">
                Enterprise BFSI accounts managed across the APAC region
              </div>
              <div className="about-bank-logos-grid">
                {banks.map((bank) => (
                  <div key={bank.name} className="about-bank-logo-card" title={bank.name}>
                    <img src={bank.logo} alt={bank.name} className="about-bank-logo-img" />
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
