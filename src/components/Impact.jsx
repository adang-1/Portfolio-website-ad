import React from 'react';

/* Clean, metric-specific SVG icons for each KPI.
   Stroke-based, minimal — consistent with the overall design language. */
const KpiIcon = ({ type }) => {
  const icons = {
    revenue: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
        <line x1="2" y1="20" x2="22" y2="20"/>
      </svg>
    ),
    trophy: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4a2 2 0 0 1-2-2V5h4"/>
        <path d="M18 9h2a2 2 0 0 0 2-2V5h-4"/>
        <path d="M12 17c-3.3 0-6-2.7-6-6V5h12v6c0 3.3-2.7 6-6 6z"/>
        <path d="M8 21h8"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    alliance: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="5" r="3"/>
        <circle cx="6" cy="12" r="3"/>
        <circle cx="18" cy="19" r="3"/>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
      </svg>
    ),
    pipeline: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
      </svg>
    ),
    efficiency: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <polyline points="16 11 12 15 8 11"/>
      </svg>
    ),
    globe: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
  };

  return icons[type] || icons.revenue;
};

const Impact = () => {
  const kpis = [
    {
      iconType: 'revenue',
      value: '$10M+ ARR',
      desc: 'Full APAC alliance revenue ownership — YoY growth delivered consistently across 6 markets',
    },
    {
      iconType: 'trophy',
      value: '120% Attainment',
      desc: "President's Club Winner FY22 — exceeded APAC and SEA targets by 20%",
    },
    {
      iconType: 'alliance',
      value: '10% Revenue via Alliance',
      desc: 'Enabled the largest global alliance partner — single relationship driving 10% of APAC revenue',
    },
    {
      iconType: 'pipeline',
      value: '$20M+ Pipeline',
      desc: 'Executive forecast governance across active enterprise pipeline in BFSI and CX verticals',
    },
    {
      iconType: 'efficiency',
      value: '30% Cost Reduction',
      desc: 'First global Voice Biometrics deployment — 30% operational reduction for BFSI client',
    },
    {
      iconType: 'globe',
      value: '6 Sub-Regions Footprint',
      desc: 'GTM and market expansion: South East Asia, ANZ, India, Japan, North Asia, Growth Markets',
    },
  ];

  return (
    <section id="impact" className="alt-bg">
      <div className="section-inner">
        <div className="section-header reveal">
          <div className="section-label">Revenue Impact</div>
          <h2 className="section-title">Measurable Impact</h2>
          <div className="section-rule"></div>
        </div>

        <div className="impact-right reveal delay-1">
          {kpis.map((kpi, idx) => (
            <div key={idx} className="impact-kpi">
              <div className="kpi-icon">
                <KpiIcon type={kpi.iconType} />
              </div>

              <div className="kpi-content">
                <div className="kpi-val">{kpi.value}</div>
                <div className="kpi-desc">{kpi.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;